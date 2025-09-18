import { Header } from 'antd/es/layout/layout'
import './App.css'
import { Button, Layout } from 'antd'
import logo from './assets/images/logo.svg';
import { useState } from 'react';


function App() {
  const [currentTheme, setCurrentTheme] = useState('light')
  return (
    <>
      <Layout>
        <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#001529' }}>
          <div className = 'logo'><img src={logo} alt='Browser Extension Logo' style={{display:'flex'}}/></div>
          <Button>{current}</Button>
        </Header>
      </Layout>
    </>
  )
}

export default App
