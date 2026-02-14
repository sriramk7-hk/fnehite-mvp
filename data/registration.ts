
const INVESTING_EXPERIENCE_OPTIONS = [
    { header: 'Beginner', description: 'I am new to investing and have little to no experience.', value: 'beginner' },
    { header: 'Moderate', description: 'I have some experience with investing and understand basic concepts.', value: 'intermediate' },
    { header: 'Expert', description: 'I am experienced with investing and actively manage my portfolio.', value: 'advanced' },
];

const INVESTING_TIME_LINE_OPTIONS = [
    { header: 'I plan to invest for long term goals', description: '15+ years', value: 'above_10_year' },
    { header: 'I plan to invest for a medium term', description: '5+ years.', value: 'upto_5_year' },
    { header: 'I might need the funds for other expenses in short term', description: '1-3 years', value: 'upto_3_year' },
];

const RISK_TOLERANCE_OPTIONS = [
    { header: 'Very Large', description: 'I am comfortable with very high risk and potential losses for the chance of very high returns.', value: 'very_large' },
    { header: 'Large', description: 'I am comfortable with high risk and potential losses for the chance of high returns.', value: 'large' },
    { header: 'Medium', description: 'I am comfortable with moderate risk and potential losses for the chance of moderate returns.', value: 'medium' },
    { header: 'Small', description: 'I prefer low risk and minimal potential losses, even if it means lower returns.', value: 'small' },
    { header: 'Very Small', description: 'I prefer very low risk and am not willing to accept significant losses.', value: 'very_small' },
]

export {
    INVESTING_EXPERIENCE_OPTIONS,
    INVESTING_TIME_LINE_OPTIONS,
    RISK_TOLERANCE_OPTIONS
}