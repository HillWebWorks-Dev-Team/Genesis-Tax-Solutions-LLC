export type AskBustaSeed = {
  issueKey: string;
  month: string;
  question: string;
  correctAnswer: "fact" | "fiction";
  explanation: string;
  irsUrl: string;
};

export const askBustaIssues: AskBustaSeed[] = [
  {
    issueKey: "2027-01",
    month: "January 2027",
    question: "Cash payments for my work do not need to be reported as income.",
    correctAnswer: "fiction",
    explanation:
      "Income earned from work is generally reportable regardless of how it is paid, even without a form from the payer.",
    irsUrl:
      "https://www.irs.gov/newsroom/filing-tips-and-updates-for-gig-economy-workers",
  },
  {
    issueKey: "2027-02",
    month: "February 2027",
    question:
      "Electronic business records can be used to keep track of income and expenses.",
    correctAnswer: "fact",
    explanation:
      "Paper and electronic systems can both be used if the electronic records are complete, accurate and accessible.",
    irsUrl:
      "https://www.irs.gov/businesses/small-businesses-self-employed/how-should-i-record-my-business-transactions",
  },
  {
    issueKey: "2027-03",
    month: "March 2027",
    question: "Paying a personal bill from a business account makes it deductible.",
    correctAnswer: "fiction",
    explanation:
      "Personal costs do not qualify merely because a business account paid them. Keep the business purpose and supporting records for actual business expenses.",
    irsUrl:
      "https://www.irs.gov/faqs/small-business-self-employed-other-business/income-expenses/income-expenses-1",
  },
  {
    issueKey: "2027-04",
    month: "April 2027",
    question:
      "An extension to file automatically gives me extra time to pay federal income tax.",
    correctAnswer: "fiction",
    explanation:
      "A filing extension generally does not extend the payment deadline. Consider the amount owed and pay on time.",
    irsUrl: "https://www.irs.gov/taxtopics/tc304",
  },
  {
    issueKey: "2027-05",
    month: "May 2027",
    question:
      "I should read an IRS notice carefully and respond by its deadline when a response is requested.",
    correctAnswer: "fact",
    explanation:
      "Review the notice, keep a copy and act by its stated deadline if the IRS requests a response.",
    irsUrl: "https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter",
  },
  {
    issueKey: "2027-06",
    month: "June 2027",
    question: "Some taxpayers need to make estimated tax payments during the year.",
    correctAnswer: "fact",
    explanation:
      "Taxpayers whose withholding and credits do not cover enough of their expected income tax may need to make estimated payments.",
    irsUrl:
      "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes",
  },
  {
    issueKey: "2027-07",
    month: "July 2027",
    question:
      "If a car is used for business and personal driving, every expense for that vehicle is deductible.",
    correctAnswer: "fiction",
    explanation:
      "Mixed-use costs generally must be allocated between qualifying business use and personal use, with suitable records.",
    irsUrl:
      "https://www.irs.gov/faqs/small-business-self-employed-other-business/income-expenses/income-expenses-1",
  },
  {
    issueKey: "2027-08",
    month: "August 2027",
    question: "I can check my federal income tax withholding during the year.",
    correctAnswer: "fact",
    explanation:
      "Review withholding and use the IRS estimator if appropriate. Employees can submit an updated Form W-4 to their employer.",
    irsUrl: "https://www.irs.gov/individuals/employees/tax-withholding",
  },
  {
    issueKey: "2027-09",
    month: "September 2027",
    question: "Every tax record can be tossed as soon as a return is filed.",
    correctAnswer: "fiction",
    explanation:
      "Keep records as long as needed to support items on a return. Retention periods vary by record and circumstance.",
    irsUrl:
      "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping",
  },
  {
    issueKey: "2027-10",
    month: "October 2027",
    question: "A separate business bank account can make recordkeeping easier.",
    correctAnswer: "fact",
    explanation:
      "Separating business and personal transactions helps organize records and identify business expenses accurately.",
    irsUrl: "https://www.irs.gov/publications/p583",
  },
  {
    issueKey: "2027-11",
    month: "November 2027",
    question:
      "A gift directly to an individual is generally a deductible charitable contribution.",
    correctAnswer: "fiction",
    explanation:
      "Personal gifts are not charitable deductions. A deductible contribution must satisfy the rules for qualified organizations and other applicable requirements.",
    irsUrl: "https://www.irs.gov/taxtopics/tc506",
  },
  {
    issueKey: "2027-12",
    month: "December 2027",
    question:
      "Recording business income and expenses as they occur helps prepare an accurate return.",
    correctAnswer: "fact",
    explanation:
      "Timely records reduce the chance that you overlook income or expenses and help substantiate amounts reported on a return.",
    irsUrl:
      "https://www.irs.gov/businesses/small-businesses-self-employed/how-should-i-record-my-business-transactions",
  },
];
