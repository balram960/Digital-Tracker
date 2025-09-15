// Semi-automatic receipt parsing using vendor templates and regex
export interface ReceiptParseResult {
  vendor?: string;
  total?: number;
  date?: string;
  receiptNumber?: string;
  items?: Array<{
    name: string;
    price: number;
    warranty?: number;
  }>;
}

const vendorTemplates = {
  flipkart: {
    vendorPattern: /flipkart/i,
    totalPattern: /(?:total|amount).*?₹?\s*([0-9,]+\.?[0-9]*)/i,
    datePattern: /(\d{1,2}\/\d{1,2}\/\d{4})/,
    receiptPattern: /(?:order|invoice|receipt).*?#?([A-Z0-9]+)/i,
  },
  amazon: {
    vendorPattern: /amazon/i,
    totalPattern: /(?:total|amount).*?₹?\s*([0-9,]+\.?[0-9]*)/i,
    datePattern: /(\d{1,2}\/\d{1,2}\/\d{4})/,
    receiptPattern: /(?:order|invoice).*?#?([A-Z0-9-]+)/i,
  },
  reliance: {
    vendorPattern: /reliance/i,
    totalPattern: /(?:total|net amount).*?₹?\s*([0-9,]+\.?[0-9]*)/i,
    datePattern: /(\d{1,2}\/\d{1,2}\/\d{4})/,
    receiptPattern: /(?:bill|receipt).*?(?:no\.?|#)\s*([0-9]+)/i,
  },
  croma: {
    vendorPattern: /croma/i,
    totalPattern: /(?:grand total|total).*?₹?\s*([0-9,]+\.?[0-9]*)/i,
    datePattern: /(\d{1,2}\/\d{1,2}\/\d{4})/,
    receiptPattern: /(?:invoice|receipt).*?(?:no\.?|#)\s*([A-Z0-9]+)/i,
  },
};

const warrantyPatterns = {
  electronics: /(?:warranty|guarantee).*?(\d+)\s*(?:year|month|yr|mon)/i,
  appliances: /(?:warranty|guarantee).*?(\d+)\s*(?:year|month|yr|mon)/i,
  mobile: /(?:warranty|guarantee).*?(\d+)\s*(?:year|month|yr|mon)/i,
};

export const parseReceiptText = (text: string): ReceiptParseResult => {
  const result: ReceiptParseResult = {};

  // Try to identify vendor
  for (const [vendor, template] of Object.entries(vendorTemplates)) {
    if (template.vendorPattern.test(text)) {
      result.vendor = vendor.charAt(0).toUpperCase() + vendor.slice(1);

      // Extract total amount
      const totalMatch = text.match(template.totalPattern);
      if (totalMatch) {
        result.total = parseFloat(totalMatch[1].replace(/,/g, ''));
      }

      // Extract date
      const dateMatch = text.match(template.datePattern);
      if (dateMatch) {
        result.date = dateMatch[1];
      }

      // Extract receipt number
      const receiptMatch = text.match(template.receiptPattern);
      if (receiptMatch) {
        result.receiptNumber = receiptMatch[1];
      }

      break;
    }
  }

  // Extract warranty information
  const warrantyMatch = text.match(warrantyPatterns.electronics);
  if (warrantyMatch) {
    const months = parseInt(warrantyMatch[1]);
    // Default warranty period assignment
    result.items = [{
      name: 'Product',
      price: result.total || 0,
      warranty: months,
    }];
  }

  return result;
};

export const extractReceiptData = (file: File): Promise<ReceiptParseResult> => {
  return new Promise((resolve) => {
    // For demo purposes, we'll simulate OCR extraction
    // In a real implementation, this would use OCR libraries
    
    const simulatedResults: ReceiptParseResult[] = [
      {
        vendor: 'Flipkart',
        total: 15999,
        date: '2024-01-15',
        receiptNumber: 'OD123456789',
        items: [
          { name: 'Samsung Galaxy Phone', price: 15999, warranty: 12 }
        ]
      },
      {
        vendor: 'Amazon',
        total: 25000,
        date: '2024-01-20',
        receiptNumber: 'AMZ-456789123',
        items: [
          { name: 'Laptop Dell Inspiron', price: 25000, warranty: 24 }
        ]
      },
      {
        vendor: 'Croma',
        total: 8500,
        date: '2024-01-25',
        receiptNumber: 'CR987654321',
        items: [
          { name: 'Air Purifier', price: 8500, warranty: 18 }
        ]
      }
    ];

    // Simulate processing delay
    setTimeout(() => {
      const randomResult = simulatedResults[Math.floor(Math.random() * simulatedResults.length)];
      resolve(randomResult);
    }, 1500);
  });
};