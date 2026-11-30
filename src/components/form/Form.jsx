/** @jsxImportSource @emotion/react */
import { useState } from "react";
import PropTypes from "prop-types";
import { Button, Dropdown } from "react-bootstrap";

import Select from "../../assets/select.png";
import Rupee from "../../assets/Rupee.png";
import Ethereum from "../../assets/Ethereum.png";

import { convertInr } from "../../conversion";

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
    <div css={styles.form} className="p-sm-5 p-3">
      <div className="half-circle">
        <img
          src={category.icon ? category.icon : Ethereum}
          css={styles.categoryIcon}
        />
      </div>
      <div css={styles.currentVal} className="pt-4">
        <p>Current value</p>
        <div className="header-amt">
          <img src={Rupee} />
          <span>&nbsp;{totalAmt}</span>
        </div>
      </div>
      <Dropdown>
        <Dropdown.Toggle
          css={styles.dropdownBtn}
          id="dropdown-basic"
          className="px-4"
        >
          <div>
            <img src={category.icon} />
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
                  <img className="currency" src={crypto.icon} />
                  <span>{crypto.name}</span>
                </div>
                {isActive == i && (
                  <img className="crypto-select" src={Select} />
                )}
              </Dropdown.Item>
            );
          })}
        </Dropdown.Menu>
      </Dropdown>
      <div>
        <p>Amount you want to invest</p>
        <div css={styles.input}>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <p className="m-0">INR</p>
        </div>
      </div>

      <div>
        <p>Est no. of {category.code} you get</p>
        <input
          css={styles.output}
          type="text"
          placeholder="0.00"
          value={totalAmt}
          disabled
          readOnly
        />
      </div>
      <Button className="mt-4" css={styles.button}>
        Buy
      </Button>
    </div>
  );
};

Form.propTypes = {
  cryptoCur: PropTypes.array,
};

export default Form;
