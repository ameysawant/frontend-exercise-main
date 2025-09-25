import { createBrowserRouter } from 'react-router-dom';
import { appRoutes } from './AppRoutes'

const router = createBrowserRouter([
    ...appRoutes,
]);

export default router;