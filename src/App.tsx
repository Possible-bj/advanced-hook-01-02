import {
  Header,
  NotificationContainer,
  TodoForm,
  TodoList,
} from "./components";
import { NotificationProvider, ThemeProvider, TodoProvider } from "./contexts";

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <TodoProvider>
          <div className="app">
            <Header />

            <main className="main-content">
              <div style={{ display: "grid", gap: "2rem" }}>
                <TodoForm />
                <TodoList />
              </div>
            </main>

            {/* <Footer /> */}
            <NotificationContainer />
          </div>
        </TodoProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
