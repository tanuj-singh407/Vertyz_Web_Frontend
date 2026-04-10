import EpisodePage from '../pages/EpisodePage'
import HomePage from '../pages/HomePage'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import SearchPage from '../pages/SearchPage'
import TermsAndConditions from '../pages/TermsAndConditions'

const UserRoutes = [
    { path: "/", element: <HomePage /> },
    { path: "/privacy-policy", element: <PrivacyPolicy /> },
    { path: "/terms-&-condition", element: <TermsAndConditions /> },
    { path: "/episode/view-episode/:id", element: <EpisodePage /> },
    { path: "/search-page/:keyword", element: <SearchPage /> }

]

export default UserRoutes