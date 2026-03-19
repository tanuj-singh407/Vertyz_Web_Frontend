import HomePage from '../pages/HomePage'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import TermsAndConditions from '../pages/TermsAndConditions'

const UserRoutes = [
    { path: "/", element: <HomePage /> },
    { path: "/privacy-policy", element: <PrivacyPolicy /> },
    { path: "/terms-&-condition", element: <TermsAndConditions /> }

]

export default UserRoutes