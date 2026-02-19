import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ConfirmModal from "../components/ConfirmModal";
import ToastStack from "../components/ToastStack";
import { initialCategories } from "../data/mockData";

const findCategoryById = (nodes, id) => {
  for (const node of nodes) {
    if (node.id === id) {
      return node;
    }

    const inChildren = findCategoryById(node.children || [], id);
    if (inChildren) {
      return inChildren;
    }
  }

  return null;
};

const addChildCategory = (nodes, parentId, nextCategory) =>
  nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children || []), nextCategory],
      };
    }

    return {
      ...node,
      children: addChildCategory(node.children || [], parentId, nextCategory),
    };
  });

const renameCategory = (nodes, targetId, nextName) =>
  nodes.map((node) => {
    if (node.id === targetId) {
      return { ...node, name: nextName };
    }

    return {
      ...node,
      children: renameCategory(node.children || [], targetId, nextName),
    };
  });

const deleteCategory = (nodes, targetId) =>
  nodes
    .filter((node) => node.id !== targetId)
    .map((node) => ({
      ...node,
      children: deleteCategory(node.children || [], targetId),
    }));

const CategoryTree = ({ nodes, selectedId, onSelect }) => (
  <ul className="admin-tree">
    {nodes.map((node) => (
      <li key={node.id} className="admin-tree-node">
        <button
          type="button"
          className={`admin-tree-label ${selectedId === node.id ? "is-selected" : ""}`}
          onClick={() => onSelect(node.id)}
        >
          {node.name}
        </button>
        {node.children?.length ? (
          <div className="admin-tree-children">
            <CategoryTree
              nodes={node.children}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          </div>
        ) : null}
      </li>
    ))}
  </ul>
);

const CategoriesPage = () => {
  const { t } = useTranslation();
  const [categories, setCategories] = useState(initialCategories);
  const [selectedId, setSelectedId] = useState(initialCategories[0]?.id || null);
  const [draftName, setDraftName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toasts, setToasts] = useState([]);
  const categoryIdRef = useRef(1000);
  const toastIdRef = useRef(0);

  const selectedCategory = useMemo(
    () => findCategoryById(categories, selectedId),
    [categories, selectedId],
  );

  const pushToast = (message, type = "success") => {
    toastIdRef.current += 1;
    const id = toastIdRef.current;
    setToasts((current) => [...current, { id, message, type }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2500);
  };

  const buildCategory = (name) => {
    categoryIdRef.current += 1;
    return {
      id: `cat-${categoryIdRef.current}`,
      name,
      children: [],
    };
  };

  const addRootCategory = () => {
    const normalizedName = draftName.trim();
    if (!normalizedName) {
      pushToast(t("categoriesAdmin.toastEnterName"), "info");
      return;
    }

    const nextCategory = buildCategory(normalizedName);
    setCategories((current) => [...current, nextCategory]);
    setSelectedId(nextCategory.id);
    setDraftName("");
    pushToast(t("categoriesAdmin.toastRootAdded"));
  };

  const addNestedCategory = () => {
    const normalizedName = draftName.trim();
    if (!normalizedName || !selectedId) {
      if (!normalizedName) {
        pushToast(t("categoriesAdmin.toastEnterName"), "info");
      } else {
        pushToast(t("categoriesAdmin.toastSelectParent"), "info");
      }
      return;
    }

    setCategories((current) =>
      addChildCategory(current, selectedId, buildCategory(normalizedName)),
    );
    setDraftName("");
    pushToast(t("categoriesAdmin.toastChildAdded"));
  };

  const renameSelectedCategory = () => {
    const normalizedName = draftName.trim();
    if (!normalizedName || !selectedId) {
      if (!normalizedName) {
        pushToast(t("categoriesAdmin.toastEnterNewName"), "info");
      } else {
        pushToast(t("categoriesAdmin.toastSelectRename"), "info");
      }
      return;
    }

    setCategories((current) => renameCategory(current, selectedId, normalizedName));
    setDraftName("");
    pushToast(t("categoriesAdmin.toastRenamed"));
  };

  const handleDeleteCategory = () => {
    if (!deleteTarget) {
      pushToast(t("categoriesAdmin.toastSelectDelete"), "info");
      return;
    }

    setCategories((current) => deleteCategory(current, deleteTarget.id));
    setSelectedId((current) => (current === deleteTarget.id ? null : current));
    setDeleteTarget(null);
    pushToast(t("categoriesAdmin.toastDeleted"));
  };

  return (
    <section className="admin-page">
      <article className="admin-panel">
        <header className="admin-panel-head">
          <div>
            <h2 className="admin-panel-title">{t("categoriesAdmin.title")}</h2>
            <p className="admin-panel-subtitle">{t("categoriesAdmin.subtitle")}</p>
          </div>
        </header>

        <div className="admin-panel-body" style={{ display: "grid", gap: 14 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <input
              className="admin-input"
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              placeholder={t("categoriesAdmin.inputPlaceholder")}
            />
            <button type="button" className="admin-button" onClick={addRootCategory}>
              {t("categoriesAdmin.addRoot")}
            </button>
            <button
              type="button"
              className="admin-button-ghost"
              onClick={addNestedCategory}
              disabled={!selectedId}
            >
              {t("categoriesAdmin.addChild")}
            </button>
            <button
              type="button"
              className="admin-button-ghost"
              onClick={renameSelectedCategory}
              disabled={!selectedId}
            >
              {t("categoriesAdmin.rename")}
            </button>
            <button
              type="button"
              className="admin-button-danger"
              disabled={!selectedCategory}
              onClick={() => setDeleteTarget(selectedCategory)}
            >
              {t("categoriesAdmin.delete")}
            </button>
          </div>

          {selectedCategory ? (
            <div className="admin-card" style={{ boxShadow: "none" }}>
              <h4>{t("categoriesAdmin.selected")}</h4>
              <div className="metric" style={{ fontSize: 18 }}>
                {selectedCategory.name}
              </div>
            </div>
          ) : null}

          <CategoryTree
            nodes={categories}
            selectedId={selectedId}
            onSelect={(categoryId) => setSelectedId(categoryId)}
          />
        </div>
      </article>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={t("categoriesAdmin.confirmTitle")}
        description={
          deleteTarget
            ? t("categoriesAdmin.confirmDescription", { name: deleteTarget.name })
            : ""
        }
        confirmText={t("categoriesAdmin.confirmDelete")}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteCategory}
      />

      <ToastStack
        toasts={toasts}
        onClose={(toastId) =>
          setToasts((current) => current.filter((toast) => toast.id !== toastId))
        }
      />
    </section>
  );
};

export default CategoriesPage;
