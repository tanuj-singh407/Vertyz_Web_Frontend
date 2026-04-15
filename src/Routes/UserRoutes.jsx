import EpisodePage from '../pages/EpisodePage'
import HomePage from '../pages/HomePage'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import PromoPage from '../pages/PromoPage'
import SearchPage from '../pages/SearchPage'
import TermsAndConditions from '../pages/TermsAndConditions'

const UserRoutes = [
    { path: "/", element: <HomePage /> },
    { path: "/privacy-policy", element: <PrivacyPolicy /> },
    { path: "/terms-&-condition", element: <TermsAndConditions /> },
    { path: "/view-episode/:movieId/:episodeId?", element: <EpisodePage /> },
    { path: "/search-page/:keyword", element: <SearchPage /> },
    { path: "/video", element:<PromoPage/> }

]

export default UserRoutes