import styled from "@emotion/styled";

const Footer = () => (
	<FooterWrapper>
		<FooterText>
			© {new Date().getFullYear()} PDF Builder. All rights reserved.
		</FooterText>
	</FooterWrapper>
);

const FooterWrapper = styled.div`
	background-color: #21175e;
	color: white;
	padding: 1.5rem;
`;

const FooterText = styled.p`
	display: flex;
	justify-content: center;
	align-items: center;
	margin: 0;
`;

export default Footer;
