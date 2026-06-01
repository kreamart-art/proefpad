import './globals.css';
import { PwaRegister } from '@/components/PwaRegister';

export const metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: { default: 'Proefpad — eerste hapjes bijhouden', template: '%s · Proefpad' },
  description:
    'Een Nederlandse, geruststellende metgezel voor de eerste hapjes. Houd bij wat je kindje proefde, introduceer allergenen met vertrouwen en deel het met oppas en oma.',
  applicationName: 'Proefpad',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Proefpad' },
  icons: { icon: '/icons/icon.svg', apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: '#8BA888',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Nunito:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
