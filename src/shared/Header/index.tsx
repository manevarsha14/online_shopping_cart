import Link from 'next/link';
import { navigation } from '@/utils/navigation';
import styles from './header.module.scss';
import { useSelector } from 'react-redux';
import { useOktaAuth } from '@okta/okta-react';
import Image from 'next/image';
import CartIcon from '../../../public/assets/shoppingCart.svg';
import { useEffect, useState } from 'react';

const Header = () => {
  const { user, isAuthenticated } = useSelector((state: any) => state.auth);
  const[loading, setLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false); 

  const { oktaAuth } = useOktaAuth();

  const handleLogin = async () => {
    
    await oktaAuth.signInWithRedirect();
  }

  // 
  useEffect(() => {
    const handler = () => setShowProfile(false);

    document.addEventListener('click', handler);

    return () => document.removeEventListener('click', handler);
  }, []);

  const handleLogout = async () => {
    await oktaAuth.signOut();
  };

  return (
    <div className={styles.header_container}>
      <div className={styles.leftSection}>
        <div className={styles.logo}>
          <Link href="./">LOGO</Link>
        </div>

        <div className={styles.link_section}>
          <nav className={styles.navigation}>
            <ul>
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.search_bar}>
          <input />
        </div>

        <div className={`${styles.link_section} ${styles.right_section}`}>
          <ul>
            <li>
              <Link href="/cart">
                <Image
                  src={CartIcon}
                  alt="Cart Icon"
                  width={32}
                  height={32}
                />
              </Link>
            </li>

            <li>
              <div
                className={styles.profileSection}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowProfile((prev) => !prev);
                }}
              >
                <div className={styles.profileContainer}></div>

                {showProfile && (
                  <div
                    className={styles.dropdown}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ul className={styles.options}>
                      {isAuthenticated ? (
                        <>
                          <li>Welcome {user?.name}</li>

                          <li>
                            <Link href="#">My Orders</Link>
                          </li>

                          <li>
                            <Link href="#">Wishlist</Link>
                          </li>

                          <li>
                            <button
                              type="button"
                              onClick={handleLogout}
                            >
                              Logout
                            </button>
                          </li>
                        </>
                      ) : (
                        <>
                          <li>
                            <span onClick={handleLogin}>Login</span>
                          </li>

                          <li>
                            <Link href="#">Wishlist</Link>
                          </li>
                        </>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;