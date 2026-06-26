export interface Subcategory {
  name: string;
  value: string;
}

export interface CategoryStructure {
  name: string;
  value: string;
  subcategories: Subcategory[];
}

export const navigationCategories: CategoryStructure[] = [
  {
    name: "Banking",
    value: "Banking",
    subcategories: [
      { name: "High-Yield Savings", value: "High-Yield Savings" },
      { name: "Checking Accounts", value: "Checking Accounts" },
      { name: "Savings Accounts", value: "Savings Accounts" },
      { name: "Banking Basics", value: "Banking Basics" }
    ]
  },
  {
    name: "Investing",
    value: "Investing",
    subcategories: [
      { name: "Investing Basics", value: "Investing Basics" },
      { name: "Portfolios", value: "Portfolios" },
      { name: "Stocks", value: "Stocks" },
      { name: "ETFs & Mutual Funds", value: "ETFs & Mutual Funds" }
    ]
  },
  {
    name: "Credit Cards",
    value: "Credit Cards",
    subcategories: [
      { name: "Best Credit Cards", value: "Best Credit Cards" },
      { name: "Reward Cards", value: "Reward Cards" },
      { name: "Building Credit", value: "Building Credit" },
      { name: "Card Management", value: "Card Management" }
    ]
  },
  {
    name: "Loans",
    value: "Loans",
    subcategories: [
      { name: "Mortgages", value: "Mortgages" },
      { name: "Personal Loans", value: "Personal Loans" },
      { name: "Student Loans", value: "Student Loans" },
      { name: "Auto Loans", value: "Auto Loans" }
    ]
  },
  {
    name: "Insurance & Budgeting",
    value: "Insurance & Budgeting",
    subcategories: [
      { name: "Budgeting Basics", value: "Budgeting Basics" },
      { name: "Financial Planning", value: "Financial Planning" },
      { name: "Managing Your Debt", value: "Managing Your Debt" },
      { name: "Budgeting Software", value: "Budgeting Software" }
    ]
  }
];
