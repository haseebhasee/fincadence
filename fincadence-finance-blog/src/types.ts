export interface Comment {
  id: string;
  author: string;
  role?: string;
  text: string;
  date: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  benchmark?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string[]; // split by paragraphs for clean layout
  category: "Banking" | "Investing" | "Credit Cards" | "Loans" | "Insurance & Budgeting";
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  likes: number;
  bookmarks: number;
  comments: Comment[];
  chartData?: ChartDataPoint[]; // dynamic interactive charts
  chartType?: "line" | "bar" | "area";
  subcategory?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  description: string;
  metricsLabel: string;
  metricsValue: string;
  detailedPoints: string[];
}
