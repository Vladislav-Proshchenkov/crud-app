function Layout({ children }) {
    return (
      <div className="layout">
        <header>
          <h1>CRUD App</h1>
        </header>
        <main>{children}</main>
      </div>
    );
  }
  
  export default Layout;