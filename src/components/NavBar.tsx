import { useRef, useState } from "react";
import styles from "./NavBar.module.css";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { ImMail4 } from "react-icons/im";
import { BsLinkedin, BsGithub } from "react-icons/bs";

const NavBar = ({
  scroll,
  selected,
}: {
  scroll: (i: number) => void;
  selected: number;
}) => {
  const [hamburger, setHamburger] = useState(true);

  const navBarRef = useRef<HTMLDivElement>(null);

  const navItems = [
    "Home",
    "About",
    "Experience",
    "Projects",
    "Skills",
    "Education",
  ];

  const handleHamburger = () => {
    if (window.innerWidth > 1200) {
      return;
    }
    if (!hamburger && navBarRef && navBarRef.current) {
      navBarRef.current.style.setProperty("height", "75px");
    }
    if (hamburger && navBarRef && navBarRef.current) {
      // if (window.innerHeight > 600)
      //   navBarRef.current.style.setProperty("height", "100vh");
      // else navBarRef.current.style.setProperty("height", "auto");
      navBarRef.current.style.setProperty("height", "auto");
    }
    setHamburger(!hamburger);
  };

  return (
    <div ref={navBarRef} className={styles.navBar}>
      <div className={styles.navIcons}>
        <div className={styles.logo}>
          <p className={styles.logoText}>Sina</p>
        </div>
        <div className={styles.hamburgerDiv}>
          {hamburger ? (
            <RxHamburgerMenu
              size="35"
              className={styles.hamburgerIcon}
              onClick={() => handleHamburger()}
            />
          ) : (
            <RxCross2
              size="35"
              className={styles.hamburgerIcon}
              onClick={() => handleHamburger()}
            />
          )}
        </div>
      </div>

      <div className={styles.navContent}>
        <ul className={styles.navItems}>
          {navItems.map((navItem, index) => (
            <li
              key={index}
              className={[
                selected === index && styles.selected,
                styles.navItem,
              ].join(" ")}
              onClick={() => {
                handleHamburger();
                scroll(index);
              }}
            >
              {navItem}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.navSocialMedia}>
        <a
          href="mailto:sinatavakolifard@gmail.com"
          target="_blank"
          className={styles.navSocialMediaItem}
        >
          <ImMail4 size={30} />
        </a>
        <a
          href="https://www.linkedin.com/in/sinatavakolifard/"
          target="_blank"
          className={styles.navSocialMediaItem}
        >
          <BsLinkedin size={30} />
        </a>
        <a
          href="https://github.com/sinatavakolifard"
          target="_blank"
          className={styles.navSocialMediaItem}
        >
          <BsGithub size={30} />
        </a>
      </div>
    </div>
  );
};

export default NavBar;
