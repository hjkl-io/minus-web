// Where beta requests go, and the email that the button starts.
const address = 'beta@minus.email';
const subject = 'Minus beta access';
const body = `Email address of my Apple Account (for the TestFlight invite):\r
\r
Gmail address I'll use in Minus:\r
`;

const link = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export default { address, link };
