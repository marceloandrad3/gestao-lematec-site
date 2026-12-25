import { createBrowserRouter } from 'react-router-dom'

import HomePage from '@/pages/Home'
import Privacidade from '@/pages/Privacidade'
import Termos from '@/pages/Termos'
import AppPage from '@/pages/App'
import AppIphone from '@/pages/AppIphone'
import AppAndroid from '@/pages/AppAndroid'
import Produtos from '@/pages/Produtos'
import NotoPage from '@/pages/Noto'
import NotoPrivacidade from '@/pages/NotoPrivacidade'
import NotoTermos from '@/pages/NotoTermos'
import CanetaEmDiaPage from '@/pages/CanetaEmDia'
import CanetaPrivacidade from '@/pages/CanetaPrivacidade'
import CanetaTermos from '@/pages/CanetaTermos'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/privacidade', element: <Privacidade /> },
  { path: '/termos', element: <Termos /> },
  { path: '/app', element: <AppPage /> },
  { path: '/app/iphone', element: <AppIphone /> },
  { path: '/app/android', element: <AppAndroid /> },
  { path: '/produtos', element: <Produtos /> },
  { path: '/noto', element: <NotoPage /> },
  { path: '/noto/privacidade', element: <NotoPrivacidade /> },
  { path: '/noto/termos', element: <NotoTermos /> },
  { path: '/caneta-em-dia', element: <CanetaEmDiaPage /> },
  { path: '/caneta-em-dia/privacidade', element: <CanetaPrivacidade /> },
  { path: '/caneta-em-dia/termos', element: <CanetaTermos /> },
])
