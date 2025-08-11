import { useCookies } from 'react-cookie';
import DashboardRoute from "./routes/DashboardRoute"
import LoginRoutes from './routes/LoginRoutes'

const App = () => {
  const [cookies] = useCookies(['token']);
  return cookies.token ? <DashboardRoute /> : <LoginRoutes />
}

export default App