import { Header } from "antd/es/layout/layout";
import { memo } from "react";
import logo from "../../assets/images/logo.svg";
import { Button } from "antd";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import './AppHeader.css'

interface AppHeaderProps{
    lightTheme?: boolean;
    onToggleTheme?: ()=> void;
}

const AppHeader:React.FC<AppHeaderProps> = memo(({lightTheme, onToggleTheme}) => {
  return (
    <Header className="app-header">
        <div className = "logo-container">
            <img
            src = {logo}
            alt = "Browser Extension Logo"
            className="logo-image"
            />
            <h1 className="app-title">Extensions</h1>
        </div>
        <Button
            type='primary'
            onClick={onToggleTheme}
            className="theme-toggle-button"
            icon={lightTheme ? <MoonOutlined/>: <SunOutlined/>}
            aria-label= {`Switch to ${lightTheme ? 'dark': 'light'} theme`}
        />
    </Header>
  )
})

AppHeader.displayName = 'AppHeader'

export default AppHeader
