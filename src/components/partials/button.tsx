import React from "react";
import styled from "@emotion/styled";

interface ButtonProps {
  type: string;
  text?: string | React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const ButtonText = styled.button<{ buttonType: string; disabled?: boolean }>`
	font-size: 14px;
	letter-spacing: 0.02rem;
	border: none;
	opacity: ${(props) => props.disabled && ".5"};
	pointer-events: ${(props) => props.disabled && "none"};
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;

	${(props) =>
		props.buttonType.includes("primary")
			? `
    background: white;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    color: #43359B;
    padding: 8px 32px;
  `
			: `
    background: transparent;
    box-shadow: none;
    color: white;
    padding: 0;
    margin-top: 0;
  `}
`;

const ButtonIcon = styled.button<{ disabled?: boolean }>`
	background: none;
	border: none;
	color: black;
	box-sizing: border-box;
	cursor: pointer;
	opacity: ${(props) => props.disabled && ".5"};
	pointer-events: ${(props) => props.disabled && "none"};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Button: React.FC<ButtonProps> = ({
	type,
	text,
	onClick,
	disabled = false,
	className = "",
	style = {},
	ariaLabel = "",
	leftIcon,
	rightIcon,
}) => {
	switch (type) {
		case "icon":
			return (
				<ButtonIcon
					onClick={onClick}
					disabled={disabled}
					aria-label={ariaLabel}
					className={className}
					style={style}
				>
					{text}
				</ButtonIcon>
			);

		default:
			return (
				<ButtonText
					buttonType={type}
					onClick={onClick}
					disabled={disabled}
					className={className}
					style={style}
					aria-label={ariaLabel}
				>
					{leftIcon && leftIcon}
					{text && <span>{text}</span>}
					{rightIcon && rightIcon}
				</ButtonText>
			);
	}
};

export default Button; 