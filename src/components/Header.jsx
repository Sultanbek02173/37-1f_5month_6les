import { Link } from 'react-router-dom';
import logo from '../img/logo(1).svg';

export default function Header() {
  return (
    <header className='container flex justify-between items-center mt-6'>
        <div>
            <Link to={'/'}>
                <img src={logo} alt="logo" />
            </Link>
        </div>

        <nav className='flex gap-15'>
            <Link to={'/episodes'}>Episodes</Link>
            <Link to={'/about'}>About</Link>
        </nav>

        <div className='flex gap-5'>
            <button>RECENT EPISODES</button>
            <button>SUBSCRIBE</button>
        </div>
    </header>
  )
}
