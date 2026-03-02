function Header(){
    return(
      
<header>
<nav id="home" class="navbar">
    <div class="logo">Umer khan</div>

    <ul class="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#aboutus">About</a></li>
        <li><a href="#skill">skills</a></li>
        <li><a href="#blogs">Blogs</a></li>
        <li><a href="#projects">project</a></li>
        <li><a href="#client">clients review</a></li>
        <li><a href="#contact">Contact</a></li>
    </ul>

    <div class="menu-toggle" onclick="toggleMenu()">
        
        <span></span>
        <span></span>
        <span></span>
    </div>
    
</nav>
</header>
);
} 

export default Header;