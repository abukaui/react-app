
export   function Header({ title, showSearch }) {
  return (
    <header>
      <h1>{title}</h1>
      {showSearch && <input type="text" placeholder="Search..." />}
    </header>
  );
}


