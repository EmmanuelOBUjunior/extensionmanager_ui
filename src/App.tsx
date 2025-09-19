// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { Content, Header } from "antd/es/layout/layout";
// import "./App.css";
// import {
//   Avatar,
//   Button,
//   Card,
//   Col,
//   ConfigProvider,
//   Layout,
//   Row,
//   Switch,
// } from "antd";
// import logo from "./assets/images/logo.svg";
// import { useState } from "react";
// import { MoonOutlined, SunOutlined } from "@ant-design/icons";
// import { useSelector } from "react-redux";
// import { useDispatch } from "react-redux";
// import { removeExtension, toggleActive } from "./store/extensionSlice";

// function App() {
//   const [lightTheme, setLightTheme] = useState(false);
//   const [activeFilter, setActiveFilter] = useState('all');
//   const extensions = useSelector((state: any) => state.extensions.extensions);
//   const dispatch = useDispatch()

//   const handleRemoveExtension=(name:string)=>{
//     dispatch(removeExtension(name))
//   }

//   const toggleExtensionState = (name:string,checked:boolean)=>{
//     dispatch(toggleActive({name, checked}))
//   }

//   const filterButtons=[
//     {key: 'all', label: 'All'},
//     {key:'active', label: 'Active'},
//     {key: 'inactive', label: 'Inactive'}
//   ]

//   const filteredExtensions = extensions.filter((extension:any) => activeFilter === 'all'? true:activeFilter === 'active'? extension.isActive: !extension.isActive)

//   console.log("Extensions:", extensions);
//   return (
//     <>
//       <ConfigProvider
//         theme={{
//           components: {
//             Layout: {
//               headerBg: lightTheme
//                 ? "hsl(200, 60%, 99%)"
//                 : "hsl(225, 23%, 24%)",
//             },
//             Button: {
//               colorPrimary: lightTheme
//                 ? "hsl(3, 71%, 56%)"
//                 : "hsl(3, 86%, 64%)",
//               primaryColor: lightTheme
//                 ? "hsl(200, 60%, 99%)"
//                 : "hsl(227, 75%, 14%)",
//               primaryShadow: "none",
//               colorPrimaryHover: lightTheme
//                 ? `hsl(3, 77%, 44%)`
//                 : `hsl(3, 71%, 56%)`,
//               colorPrimaryBorder: lightTheme
//                 ? "hsl(3, 71%, 56%)"
//                 : "hsl(3, 86%, 64%)",
//               colorPrimaryActive: lightTheme
//                 ? "hsl(3, 71%, 56%)"
//                 : "hsl(3, 86%, 64%)",
//               colorPrimaryTextActive: lightTheme
//                 ? "hsl(0, 0%, 93%)"
//                 : "hsl(226, 11%, 37%)",
//             },
//             Card: {
//               padding: 10,
//               bodyPadding: 25,
//               colorBgContainer: lightTheme
//                 ? "hsl(200, 60%, 99%)"
//                 : "hsl(225, 23%, 24%)",
//               colorTextHeading: lightTheme
//                 ? `hsl(227, 75%, 14%)`
//                 : `hsl(200, 60%, 99%)`,
//               colorTextDescription: lightTheme
//                 ? `hsl(226, 11%, 37%)`
//                 : `hsl(0, 0%, 78%)`,
//             },
//             Switch: {
//               colorPrimary: lightTheme
//                 ? `hsl(3, 71%, 56%)`
//                 : `hsl(3, 86%, 64%)`,
//               colorPrimaryHover: lightTheme
//                 ? `hsl(3, 71%, 56%)`
//                 : `hsl(3, 86%, 64%)`,
//             },
//           },
//         }}
//       >
//         <Layout
//           style={{
//             minHeight: "100vh",
//             background: lightTheme
//               ? "linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)"
//               : "linear-gradient(180deg, #040918 0%, #091540 100%)",
//             display: "flex",
//             alignItems: "center",
//             padding: "20px",
//           }}
//         >
//           <Header
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               borderRadius: "20px",
//               width: "80%",
//               padding: "0 20px",
//             }}
//           >
//             <div
//               className="logo"
//               style={{
//                 display: "flex",
//                 justifyContent: "start",
//                 alignItems: "center",
//                 gap: "8px",
//               }}
//             >
//               <img
//                 src={logo}
//                 alt="Browser Extension Logo"
//                 style={{ display: "flex" }}
//               />
//               <p
//                 style={{
//                   color: lightTheme
//                     ? "hsl(227, 75%, 14%)"
//                     : "hsl(200, 60%, 99%)",
//                   fontWeight: "bold",
//                   fontSize: "20px",
//                 }}
//               >
//                 Extensions
//               </p>
//             </div>
//             <Button
//               type="primary"
//               onClick={() => setLightTheme(!lightTheme)}
//               style={{
//                 padding: "18px 14px",
//                 borderRadius: "10px",
//                 backgroundColor: lightTheme
//                   ? "hsl(0, 0%, 93%)"
//                   : "hsl(226, 11%, 37%)",
//               }}
//             >
//               {lightTheme ? (
//                 <MoonOutlined size={100} />
//               ) : (
//                 <SunOutlined size={16} />
//               )}
//             </Button>
//           </Header>
//           <Content style={{ marginTop: "30px", width: "80%" }}>
//             <div
//               className="list-header"
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//               }}
//             >
//               <h2
//                 style={{
//                   color: lightTheme
//                     ? "hsl(227, 75%, 14%)"
//                     : "hsl(200, 60%, 99%)",
//                 }}
//               >
//                 Extensions List
//               </h2>
//               <div style={{ display: "flex", gap: "10px" }}>    
//                 {
//                   filterButtons.map((button)=>(
//                     <Button
//                     key={button.key}
//                   type={activeFilter === button.key ? 'primary':'default'}
//                   style={{ borderRadius: "40px", border: "1px solid #888888" }}
//                   onClick={()=> setActiveFilter(button.key)}
//                 >
//                   {button.label}
//                 </Button>
//                   ))
//                 }
//               </div>
//             </div>
//             <Row gutter={[16, 16]} justify="start">
//               {filteredExtensions.map((extension:any, index:number)=>(
//                 <Col key={index} xs={24} md={8}>
//                 <Card style={{ borderRadius: "20px" }}>
//                   <Card.Meta
//                     avatar={<Avatar src={extension.logo} />}
//                     title={extension.name}
//                     description={
//                       <p>
//                         {extension.description}
//                       </p>
//                     }
//                     style={{ marginBottom: "30px" }}
//                   />
//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                     }}
//                   >
//                     <Button
//                       type="default"
//                       style={{
//                         borderRadius: "40px",
//                         border: "1px solid #888888",
//                       }}
//                       onClick={()=>handleRemoveExtension(extension.name)}
//                     >
//                       Remove
//                     </Button>
//                     , <Switch checked={extension.isActive} onChange={()=>toggleExtensionState(extension.name, !extension.isActive)}/>
//                   </div>
//                 </Card>
//               </Col>
//               ))}
//             </Row>
//           </Content>
//         </Layout>
//       </ConfigProvider>
//     </>
//   );
// }

// export default App;

import React from 'react';
import { ConfigProvider, Layout } from 'antd';
import { useTheme } from './hooks/useTheme';
import { getThemeConfig } from './config/theme';
import AppHeader from './components/AppHeader/AppHeader';
import ExtensionList from './components/ExtensionList/ExtensionList';
import './App.css';

const App: React.FC = () => {
  const { lightTheme, toggleTheme } = useTheme();
  const themeConfig = getThemeConfig(lightTheme);

  return (
    <ConfigProvider theme={themeConfig}>
      <Layout className={`app-layout ${lightTheme ? 'light' : 'dark'}`}>
        <AppHeader 
          lightTheme={lightTheme} 
          onToggleTheme={toggleTheme} 
        />
        <ExtensionList lightTheme={lightTheme} />
      </Layout>
    </ConfigProvider>
  );
};

export default App;
