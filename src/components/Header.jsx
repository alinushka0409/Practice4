import { Link } from 'react-router-dom';

import logo from '../assets/Images/logo.png';

function Header() {
    return (
        <header>
            <img className='logotype' src={logo} alt="Логотип приложения" width={100} />
            <h1>Список задач</h1>
            <nav className='Link'>
                <Link to="/">Задачи</Link> | <Link to="/about">О приложении</Link>
            </nav>
        </header>
    );
}

export default Header;



