export interface Product {
  name: string;
  price: number;
  description: string;
}

export interface AdminStat {
  label: string;
  value: string;
  change: string;
  icon: string;
}

export interface Activity {
  user: string;
  action: string;
  time: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface NavigationItem {
  label: string;
  icon: string;
  active: boolean;
  route?: string;
}
