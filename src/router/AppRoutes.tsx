import PageNotFound from '../components/feedback/page-not-found/PageNotFound';
import MainLayout from '../layouts/Mainlayout';
import StartPage from '../pages/start-page/StartPage';
import GamePage from '../pages/game-page/GamePage';
import EndPage from '../pages/end-page/EndPage';    

export const appRoutes = [
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                path: '/',
                element: <StartPage />
            },
            {
                path: '/game',
                element: <GamePage />
            },
            {
                path: '/end',
                element: <EndPage />
            },
            {
                path: '*',
                element: <PageNotFound />
            }
        ],
    },
];
