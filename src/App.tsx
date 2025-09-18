import { Header } from "antd/es/layout/layout";
import "./App.css";
import { Button, ConfigProvider, Layout } from "antd";
import logo from "./assets/images/logo.svg";
import { useState } from "react";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";

function App() {
  const [lightTheme, setLightTheme] = useState(false);
  return (
    <>
    <ConfigProvider
      theme={{
        components:{
          Layout:{
            headerBg: lightTheme ? '#fff' : '#001529',
          }
        }
      }}
    >
      <Layout style={{ minHeight: "100vh", background: lightTheme ? 'linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)' : 'linear-gradient(180deg, #040918 0%, #091540 100%)', display:'flex', alignItems:'center',paddingTop: '20px'}}>
        <Header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderRadius: '10px',
            width: '80%'
          }}
        >
          <div className="logo">
            <img
              src={logo}
              alt="Browser Extension Logo"
              style={{ display: "flex" }}
            />
          </div>
          <Button onClick={() => setLightTheme(!lightTheme)}>
            {lightTheme ? (
              <MoonOutlined size={100} />
            ) : (
              <SunOutlined size={16} />
            )}
          </Button>
        </Header>
      </Layout>
    </ConfigProvider>
    </>
  );
}

export default App;
