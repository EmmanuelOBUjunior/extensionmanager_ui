import { Content, Header } from "antd/es/layout/layout";
import "./App.css";
import { Avatar, Button, Card, Col, ConfigProvider, Layout, Row, Switch } from "antd";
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
            headerBg: lightTheme ? 'hsl(200, 60%, 99%)' : 'hsl(225, 23%, 24%)',
          },
          Button:{
            colorPrimary: lightTheme ? 'hsl(200, 60%, 99%)': 'hsl(226, 11%, 37%)',
            primaryColor: lightTheme ? 'hsl(227, 75%, 14%)': 'hsl(200, 60%, 99%)',
            primaryShadow: 'none',
            colorPrimaryHover: lightTheme ? `hsl(217, 61%, 90%)`: `hsl(0, 0%, 78%)`,
            colorPrimaryBorder: lightTheme? 'hsl(3, 71%, 56%)': 'hsl(3, 86%, 64%)',
            colorPrimaryActive: lightTheme? 'hsl(3, 71%, 56%)': 'hsl(3, 86%, 64%)',
            colorPrimaryTextActive: lightTheme? 'hsl(0, 0%, 93%)': 'hsl(226, 11%, 37%)', 
          },
          Card:{
            padding: 10,
            bodyPadding: 25,
            colorBgContainer: lightTheme ? 'hsl(200, 60%, 99%)': 'hsl(225, 23%, 24%)',
            colorTextHeading: lightTheme ? `hsl(227, 75%, 14%)` : `hsl(200, 60%, 99%)`,
            colorTextDescription: lightTheme ? `hsl(226, 11%, 37%)` : `hsl(0, 0%, 78%)`,
            
          },
          Switch:{
            colorPrimary: lightTheme ? `hsl(3, 71%, 56%)` : `hsl(3, 86%, 64%)`,
            colorPrimaryHover: lightTheme ? `hsl(3, 71%, 56%)` : `hsl(3, 86%, 64%)`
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
            borderRadius: '20px',
            width: '80%',
            padding:'0 20px'
          }}
        >
          <div className="logo" style={{display:'flex', justifyContent: 'start', alignItems: 'center', gap:'8px'}}>
            <img
              src={logo}
              alt="Browser Extension Logo"
              style={{ display: "flex" }}
            />
            <p style={{color: lightTheme? 'hsl(227, 75%, 14%)':'hsl(200, 60%, 99%)', fontWeight: 'bold', fontSize:'20px'}}>Extensions</p>
          </div>
          <Button type = 'primary' onClick={() => setLightTheme(!lightTheme)} style={{padding:'18px 14px', borderRadius: '10px', backgroundColor: lightTheme ? 'hsl(0, 0%, 93%)': 'hsl(226, 11%, 37%)'}}>
            {lightTheme ? (
              <MoonOutlined size={100} />
            ) : (
              <SunOutlined size={16} />
            )}
          </Button>
        </Header>
        <Content style={{marginTop: '30px', width: '80%'}}>
        <div className="list-header" style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h2 style={{color: lightTheme? 'hsl(227, 75%, 14%)':'hsl(200, 60%, 99%)'}}>Extensions List</h2>
          <div style={{display:'flex', gap:'10px'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>All</Button>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Active</Button>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Inactive</Button>
          </div>
        </div>
          <Row gutter = {[16,16]} justify='start'>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
            <Col xs={24} md={8}><Card style={{borderRadius: '20px'}}>
            <Card.Meta
            avatar = {<Avatar src={logo} />}
            title = 'DevLens'
            description = {<p>Quickly inpect page layouts and visualize element boundaries</p>}
            style={{marginBottom:'30px'}}
            />
            <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Button type="primary" style={{borderRadius: '40px', border: '1px solid #888888'}}>Remove</Button>, <Switch/>
            </div>
          </Card></Col>
        </Row>
        </Content>
      </Layout>
    </ConfigProvider>
    </>
  );
}

export default App;
