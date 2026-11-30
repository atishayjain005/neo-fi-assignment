/** @jsxImportSource @emotion/react */
import { useState } from "react";
import PropTypes from "prop-types";
import { Button, Dropdown } from "react-bootstrap";

import Select from "../../assets/select.png";
import Rupee from "../../assets/Rupee.png";
import Ethereum from "../../assets/Ethereum.png";

import { convertInr, DEMO_RATES } from "../../conversion";

import * as styles from "./Form.styles";

const Form = ({ cryptoCur }) => {
  const [isActive, setIsActive] = useState(0);
  const [category, setCategory] = useState({
    icon: Ethereum,
    name: "Ethereum",
    code: "ETH",
  });
  const [amount, setAmount] = useState("");
  const totalAmt = convertInr(amount, category.code);


  return (
    <main id="converter" aria-label="INR to crypto demo converter" css={styles.form} className="p-sm-5 p-3">
      <div className="half-circle">
        <img
          alt=""
          src={category.icon ? category.icon : Ethereum}
          css={styles.categoryIcon}
        />
      </div>
      <div css={styles.currentVal} className="pt-5">
        <p>Demo price per {category.code}</p>
        <div className="header-amt">
          <img src={Rupee} alt="INR" />
          <span>&nbsp;{DEMO_RATES[category.code].toLocaleString("en-IN")}</span>
        </div>
      </div>
      <Dropdown>
        <Dropdown.Toggle
          css={styles.dropdownBtn}
          id="dropdown-basic"
          className="px-4"
        >
          <div>
            <img src={category.icon} alt="" />
            <span>{category.name}</span>
          </div>
        </Dropdown.Toggle>
        <Dropdown.Menu css={styles.dropdownMenu} className="p-4">
          {cryptoCur.map((crypto, i) => {
            return (
              <Dropdown.Item
                className="drop-item"
                key={i}
                onClick={() => {
                  setIsActive(i);
                  setCategory({
                    icon: crypto.icon,
                    name: crypto.name,
                    code: crypto.code,
                  });
                }}
              >
                <div>
                  <img className="currency" src={crypto.icon} alt="" />
                  <span>{crypto.name}</span>
                </div>
                {isActive == i && (
                  <img className="crypto-select" src={Select} alt="Selected" />
                )}
              </Dropdown.Item>
            );
          })}
        </Dropdown.Menu>
      </Dropdown>
      <div>
        <label htmlFor="inr-amount">Amount in INR</label>
        <div css={styles.input}>
          <input
            id="inr-amount"
            type="number"
            min="0"
            step="any"
            max={Number.MAX_SAFE_INTEGER}
            aria-invalid={totalAmt === null}
            aria-describedby="amount-help"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <p className="m-0">INR</p>
        </div>
      </div>

      <p id="amount-help" role={totalAmt === null ? "alert" : undefined}>
        {totalAmt === null ? "Enter a non-negative amount no greater than 9,007,199,254,740,991 INR." : "Fixed demo rates from the original assignment. Not live market prices; fees are not included."}
      </p>
      <div>
        <label htmlFor="token-estimate">Estimated {category.code}</label>
        <input
          css={styles.output}
          id="token-estimate"
          type="text"
          placeholder="0.00"
          value={totalAmt ?? ""}
          aria-live="polite"
          readOnly
        />
      </div>
      <Button className="mt-4" css={styles.button} disabled aria-describedby="demo-note">
        Buy (demo only)
      </Button>
      <p id="demo-note">Conversion demo only. Purchases and wallet connections are unavailable.</p>
    </main>
  );
};

Form.propTypes = {
  cryptoCur: PropTypes.array,
};

export default Form;
