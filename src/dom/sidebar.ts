import { createDOMElement } from "../utils/utils";

function renderSidebar(): HTMLElement {
  const sidebarWrapper = createDOMElement({
    kind: "div",
    classes: ["sidebar"],
  });

  // Profile
  const profile = createDOMElement({
    kind: "div",
    classes: ["profile-tab"],
  });

  // Expenses
  const expensesTab = createDOMElement({
    kind: "div",
    classes: ["expenses-tab"],
  });

  // Settings
  const settingsTab = createDOMElement({
    kind: "div",
    classes: ["settings-tab"],
  });

  sidebarWrapper.appendChild(profile);
  sidebarWrapper.appendChild(expensesTab);
  sidebarWrapper.appendChild(settingsTab);

  return sidebarWrapper;
}

export { renderSidebar };
