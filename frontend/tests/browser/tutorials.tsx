import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import { createRoot } from "react-dom/client";
import Router from "../../src/core/router/Router";
import { store } from "../../src/store";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <MemoryRouter initialEntries={["/tutorials"]}>
      <Router />
    </MemoryRouter>
  </Provider>,
);
