import React, { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import axios from "axios";
import { auth, db } from "../../Firebase";
import { AuthContext } from "./authContext";

// eslint-disable-next-line react-refresh/only-export-components
export { useAuth } from "./authContext";

const USERS_API_URL =
  "https://6961e92cd9d64c761906786f.mockapi.io/parfume/1/users";

const normalizeRole = (role) =>
  String(role || "user").toLowerCase() === "admin" ? "admin" : "user";

const getRoleStorageKey = (uid) => `lavskin-role:${uid}`;

const setStoredRole = (uid, role) => {
  if (typeof window === "undefined") {
    return;
  }

  if (!uid) {
    return;
  }

  window.localStorage.setItem(getRoleStorageKey(uid), normalizeRole(role));
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState("user");
  const [loading, setLoading] = useState(true);

  const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({
    prompt: "select_account",
  });

  const checkUserExistsInApi = async (email) => {
    try {
      const response = await axios.get(
        `${USERS_API_URL}?email=${encodeURIComponent(email)}`,
      );
      return Array.isArray(response.data) && response.data.length > 0;
    } catch (error) {
      console.error("Error checking user in API:", error);
      return false;
    }
  };

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!isMounted) {
        return;
      }

      setUser(currentUser);

      if (!currentUser) {
        setUserRole("user");
        setLoading(false);
        return;
      }

      try {
        const userDocRef = doc(db, "users", currentUser.uid);
        const userDocSnap = await getDoc(userDocRef);

        const roleFromDb = userDocSnap.exists()
          ? normalizeRole(userDocSnap.data()?.role)
          : null;
        const finalRole = roleFromDb || "user";

        if (isMounted) {
          setUserRole(finalRole);
        }
        setStoredRole(currentUser.uid, finalRole);
      } catch (error) {
        console.error("Error resolving user role:", error);
        if (isMounted) {
          setUserRole("user");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = async (role) => {
    const expectedRole = role ? normalizeRole(role) : null;

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const uid = result.user.uid;
      const userDocRef = doc(db, "users", uid);
      const userDocSnap = await getDoc(userDocRef);

      const dbRole = userDocSnap.exists() ? userDocSnap.data()?.role : null;
      const accountRole = dbRole ? normalizeRole(dbRole) : expectedRole || "user";

      if (expectedRole && accountRole !== expectedRole) {
        await signOut(auth);
        const error = new Error("Selected role does not match account role.");
        error.code = "auth/role-mismatch";
        throw error;
      }

      const userData = {
        email: result.user.email || "",
        uid,
        displayName:
          result.user.displayName || result.user.email?.split("@")[0] || "",
        photoURL: result.user.photoURL || "",
        provider: "google",
        role: accountRole,
        createdAt: userDocSnap.exists()
          ? userDocSnap.data()?.createdAt || new Date().toISOString()
          : new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };

      await setDoc(userDocRef, userData, { merge: true });

      const userExistsInApi = await checkUserExistsInApi(result.user.email || "");
      if (!userExistsInApi) {
        await axios.post(USERS_API_URL, userData);
      }

      setStoredRole(uid, accountRole);
      setUserRole(accountRole);
      setUser(result.user);

      return result;
    } catch (error) {
      console.error("Google sign-in error:", error);
      throw error;
    }
  };

  const register = async (email, password, role = "user") => {
    const selectedRole = normalizeRole(role);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const uid = userCredential.user.uid;
      const userDocRef = doc(db, "users", uid);
      const userData = {
        email,
        uid,
        displayName: userCredential.user.email?.split("@")[0] || "",
        createdAt: new Date().toISOString(),
        provider: "email",
        role: selectedRole,
        lastLogin: new Date().toISOString(),
      };

      await setDoc(userDocRef, userData, { merge: true });

      const userExistsInApi = await checkUserExistsInApi(email);
      if (!userExistsInApi) {
        await axios.post(USERS_API_URL, userData);
      }

      setStoredRole(uid, selectedRole);
      setUserRole(selectedRole);
      setUser(userCredential.user);

      return userCredential;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  const login = async (email, password, role) => {
    const expectedRole = role ? normalizeRole(role) : null;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      const userDocRef = doc(db, "users", uid);
      const userDocSnap = await getDoc(userDocRef);

      const dbRole = userDocSnap.exists() ? userDocSnap.data()?.role : null;
      const accountRole = dbRole ? normalizeRole(dbRole) : expectedRole || "user";

      if (expectedRole && accountRole !== expectedRole) {
        await signOut(auth);
        const error = new Error("Selected role does not match account role.");
        error.code = "auth/role-mismatch";
        throw error;
      }

      const userData = {
        email,
        uid,
        role: accountRole,
        lastLogin: new Date().toISOString(),
      };

      await setDoc(userDocRef, userData, { merge: true });

      const userExistsInApi = await checkUserExistsInApi(email);
      if (!userExistsInApi) {
        await axios.post(USERS_API_URL, userData);
      }

      setStoredRole(uid, accountRole);
      setUserRole(accountRole);
      setUser(userCredential.user);

      return userCredential;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDocRef = doc(db, "users", currentUser.uid);
        await setDoc(
          userDocRef,
          {
            lastSeen: new Date().toISOString(),
            status: "offline",
          },
          { merge: true },
        );
      }

      await signOut(auth);
      setUserRole("user");
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  const values = {
    user,
    currentUser: user,
    role: userRole,
    isAdmin: userRole === "admin",
    loading,
    register,
    login,
    signInWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={values}>{!loading && children}</AuthContext.Provider>;
};

export default AuthProvider;
