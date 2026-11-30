/** @jsxImportSource @emotion/react */
import React, { useState, useRef } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";

import logo from "../../assets/neo-fi.png";
import Hamburger from "../../assets/Hamburger.png";

import * as styles from "./Navbar.styles";

const NavigationBar = () => {
  const menuButton = useRef(null);
  const [hamOn, setHamOn] = useState(false);

  const [dimensions, setDimensions] = React.useState(window.innerWidth);

  const handleResize = () => {
    setDimensions(window.innerWidth);
  };
  React.useEffect(() => {
    window.addEventListener("resize", handleResize, false);
    return () => window.removeEventListener("resize", handleResize, false);
  }, []);

  return dimensions < 800 ? (
    <nav aria-label="Main navigation" css={styles.wrapper} onKeyDown={(event) => {
      if (event.key === "Escape" && hamOn) { setHamOn(false); menuButton.current?.focus(); }
    }}>
      <Container>
        <div css={styles.innerWrapper}>
          <img className="p-2" src={logo} alt="NeoFi logo" />
          <button type="button" ref={menuButton} aria-label="Toggle navigation"
            aria-expanded={hamOn} aria-controls="mobile-navigation"
            className="menu-toggle" onClick={() => setHamOn(!hamOn)}>
            <img src={Hamburger} width="50" alt="" className="p-2" />
          </button>
        </div>
        {hamOn && (
          <div id="mobile-navigation">
            <div>
              {["Trade", "Earn", "Support", "About"].map((nav, i) => {
                return (
                  <button
                    type="button"
                    disabled={i !== 0}
                    key={i}
                    css={styles.navMob}
                    className="p-3"
                    onClick={() => { setHamOn(false); document.getElementById("inr-amount")?.focus(); }}
                  >
                    {nav}{i !== 0 ? " (unavailable in demo)" : ""}
                  </button>
                );
              })}
            </div>
            <Button
              className="py-2 my-4 px-3 w-100"
              disabled
              css={styles.button}
            >
              Connect wallet (demo only)
            </Button>
          </div>
        )}
      </Container>
    </nav>
  ) : (
    <Navbar css={styles.wrapper} variant="dark" aria-label="Main navigation">
      <Container>
        <Navbar.Brand>
          <img src={logo} alt="NeoFi logo" />
        </Navbar.Brand>
        <Nav>
          {["Trade", "Earn", "Support", "About"].map((nav, i) => {
            return (
              <Nav.Link
                key={i}
                css={i === 0 ? styles.activeNav : styles.nav}
                disabled={i !== 0}
                href={i === 0 ? "#converter" : undefined}
                title={i !== 0 ? "Unavailable in demo" : undefined}
                className="p-4"
                onClick={i === 0 ? () => document.getElementById("inr-amount")?.focus() : undefined}
              >
                {nav}
              </Nav.Link>
            );
          })}
        </Nav>
        <Button className="py-2 px-3" css={styles.button} disabled>
          Connect wallet (demo only)
        </Button>
      </Container>
    </Navbar>
  );
};
export default NavigationBar;
