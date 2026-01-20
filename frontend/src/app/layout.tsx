import type { Metadata } from "next";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, App } from 'antd';
import esES from 'antd/locale/es_ES';
import { AuthProvider } from '@/hooks';
import "./globals.css";

export const metadata: Metadata = {
  title: "ServiFlow - Mini ERP",
  description: "Mini ERP para Empresas de Servicios Técnicos y Mantenimiento",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <AntdRegistry>
          <ConfigProvider locale={esES} theme={{ token: { colorPrimary: '#1890ff' } }}>
            <App>
              <AuthProvider>
                {children}
              </AuthProvider>
            </App>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}

