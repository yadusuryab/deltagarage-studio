export const categorySchema = {
  name: 'category',
  type: 'document',
  title: 'Category',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Category Name',
      description: 'The name of the category (e.g., Car Lights, Seat Covers).',
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      description: 'A unique identifier for the category used in URLs.',
      options: {
        source: 'name',
        maxLength: 96,
      },
    },
    {
      name: 'image',
      type: 'image',
      title: 'Category Image',
      description: 'An image representing the category.',
      options: {
        hotspot: true, // Enables hotspot for responsive cropping
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Important for SEO and accessibility.',
        },
      ],
    },
  ],
};
  
export const productSchema = {
  name: 'product',
  type: 'document',
  title: 'Product',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Product Name',
      description: 'The name of the product.',
    },
    {
      name: 'category',
      type: 'reference',
      title: 'Category',
      description: 'The category this product belongs to.',
      to: [{ type: 'category' }],
    },
    {
      name: 'brand',
      type: 'string',
      title: 'Brand',
      description: 'The brand of the product.',
    },
    {
      name: 'compatibility',
      type: 'string',
      title: 'Compatibility',
      description: 'Compatible car models.',
    },
    {
      name: 'features',
      type: 'array',
      title: 'Features',
      of: [{ type: 'string' }],
    },
    {
      name: 'images',
      type: 'array',
      title: 'Images',
      of: [{ type: 'image' }],
    },
    {
      name: 'quantity',
      type: 'number',
      title: 'Quantity',
      description: 'The Available Quantity of the product.',
    },
    {
      name: 'price',
      type: 'number',
      title: 'Price',
      description: 'The price of the product.',
    },
    {
      name: 'offerPrice',
      type: 'number',
      title: 'Offer Price',
      description: 'The discounted price.',
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
      description: 'Detailed product description.',
    },
    {
      name: 'codCharge',
      type: 'number',
      title: 'COD Charge',
      description: 'Cash on Delivery charge for this product.',
      initialValue: 100,
    },
    {
      name: 'prepaidCharge',
      type: 'number',
      title: 'Prepaid Charge',
      description: 'Prepaid payment charge for this product.',
      initialValue: 80,
    },
    {
      name: 'soldOut',
      type: 'boolean',
      title: 'Sold Out',
      description: 'Toggle to mark product as sold out.',
      initialValue: false,
    },
    {
      name: 'hidden',
      type: 'boolean',
      title: 'Hidden',
      description: 'Toggle to hide product from the storefront.',
      initialValue: false,
    },
  ],
};
  
  export const orderSchema = {
    name: "order",
    title: "Order",
    type: "document",
    fields: [
      // Customer Information
      {
        name: "name",
        title: "Customer Name",
        type: "string",
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: "email",
        title: "Customer Email",
        type: "string",
        validation: (Rule: { required: () => { (): any; new(): any; email: { (): any; new(): any; }; }; }) => Rule.required().email(),
      },
      {
        name: "phone",
        title: "Customer Phone",
        type: "string",
        validation: (Rule: { required: () => { (): any; new(): any; regex: { (arg0: RegExp, arg1: { name: string; description: string; }): any; new(): any; }; }; }) => Rule.required().regex(/^\d{10}$/, {
          name: "phone",
          description: "Phone number must be 10 digits.",
        }),
      },
      {
        name: "address",
        title: "Shipping Address",
        type: "text",
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: "district",
        title: "District",
        type: "string",
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: "state",
        title: "State",
        type: "string",
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: "pincode",
        title: "Pincode",
        type: "string",
        validation: (Rule: { required: () => { (): any; new(): any; regex: { (arg0: RegExp, arg1: { name: string; description: string; }): any; new(): any; }; }; }) => Rule.required().regex(/^\d{6}$/, {
          name: "pincode",
          description: "Pincode must be 6 digits.",
        }),
      },
      {
        name: "productDetails",
        title: "Product Details",
        type: "array",
        of: [
          {
            type: "object",
            name: "productDetail",
            fields: [
              {
                name: "productId",
                title: "Product ID",
                type: "reference",
                to: [{ type: "product" }],
                validation: (Rule: { required: () => any; }) => Rule.required(),
              },
              {
                name: "name",
                title: "Product Name",
                type: "string",
                validation: (Rule: { required: () => any; }) => Rule.required(),
              },
              {
                name: "brand",
                title: "Brand",
                type: "string",
              },
              {
                name: "quantity",
                title: "Quantity",
                type: "number",
                validation: (Rule: { required: () => { (): any; new(): any; min: { (arg0: number): any; new(): any; }; }; }) => Rule.required().min(1),
              },
              {
                name: "price",
                title: "Price",
                type: "number",
                validation: (Rule: { required: () => { (): any; new(): any; min: { (arg0: number): any; new(): any; }; }; }) => Rule.required().min(0),
              },
              {
                name: "key",
                title: "Unique Key",
                type: "string",
                description: "Unique identifier for this product in the order",
                validation: (Rule: { required: () => any; }) => Rule.required(),
              },
              
            ],
          },
        ],
        validation: (Rule: { required: () => { (): any; new(): any; min: { (arg0: number): any; new(): any; }; }; }) => Rule.required().min(1),
      },
  
      // Payment Information
      {
        name: "payment_method",
        title: "Payment Method",
        type: "string",
        options: {
          list: [
            { title: "Cash on Delivery", value: "cod" },
            { title: "Online Payment", value: "online" },
          ],
        },
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },

      {
        name: "transactionID",
        title: "Transaction ID",
        type: "string",
        description: "Payment ID provided by the payment gateway (e.g., Cashfree).",
      },
      {
        name: "payment_status",
        title: "Payment Status",
        type: "string",
        options: {
          list: [
            { title: "Pending", value: "pending" },
            { title: "Completed", value: "completed" },
            { title: "Failed", value: "failed" },
          ],
        },
        initialValue: "pending",
      },
      {
        name: "payment_amount",
        title: "Payment Amount",
        type: "number",
        validation: (Rule: { required: () => { (): any; new(): any; min: { (arg0: number): any; new(): any; }; }; }) => Rule.required().min(0),
      },
      {
        name: "payment_date",
        title: "Payment Date",
        type: "datetime",
        description: "Date and time when the payment was completed.",
      },
   {
      name: 'appliedPromoCode',
      title: 'Applied Promo Code',
      type: 'reference',
      to: [{ type: 'promoCode' }],
      description: 'Promo code applied to this order.',
    },
    {
      name: 'promoDiscount',
      title: 'Promo Code Discount',
      type: 'number',
      description: 'Discount amount applied from promo code.',
      initialValue: 0,
    },
    {
      name: 'promoCodeUsed',
      title: 'Promo Code Used',
      type: 'string',
      description: 'The actual promo code string that was used.',
    },
      // Shipping Information
      {
        name: "trackingId",
        title: "Tracking ID",
        type: "string",
        description: "Tracking ID provided by the shipping partner.",
      },
      {
        name: "shipping_charge",
        title: "Shipping Charge",
        type: "number",
        validation: (Rule: { required: () => { (): any; new(): any; min: { (arg0: number): any; new(): any; }; }; }) => Rule.required().min(0),
      },
      {
        name: "shipping_status",
        title: "Shipping Status",
        type: "string",
        options: {
          list: [
            { title: "Pending", value: "pending" },
            { title: "Shipped", value: "shipped" },
            { title: "Delivered", value: "delivered" },
          ],
        },
        initialValue: "pending",
      },
  
      // Order Status
      {
        name: "status",
        title: "Order Status",
        type: "string",
        options: {
          list: [
            { title: "Pending", value: "pending" },
            { title: "Processing", value: "processing" },
            { title: "Shipped", value: "shipped" },
            { title: "Delivered", value: "delivered" },
            { title: "Cancelled", value: "cancelled" },
          ],
        },
        initialValue: "pending",
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: "order_date",
        title: "Order Date",
        type: "datetime",
        validation: (Rule: { required: () => any; }) => Rule.required(),
        description: "Date and time when the order was placed.",
      },
  
      // Additional Notes
      {
        name: "notes",
        title: "Notes",
        type: "text",
        description: "Any additional notes or comments for the order.",
      },
    ],
  };
  
  export const promoCodeSchema = {
    name: 'promoCode',
    type: 'document',
    title: 'Promo Code',
    icon: () => '🎟️', // Optional: Adds an icon in the Sanity Studio
    fields: [
      {
        name: 'code',
        type: 'string',
        title: 'Promo Code',
        description: 'The actual promo code that customers will enter (e.g., SUMMER20, WELCOME10).',
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: 'description',
        type: 'text',
        title: 'Description',
        description: 'What this promo code offers and any terms/conditions.',
      },
      {
        name: 'discountType',
        type: 'string',
        title: 'Discount Type',
        options: {
          list: [
            { title: 'Percentage', value: 'percentage' },
            { title: 'Fixed Amount', value: 'fixed' },
            { title: 'Free Shipping', value: 'freeShipping' },
          ],
          layout: 'radio', // or 'dropdown'
        },
        initialValue: 'percentage',
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: 'discountValue',
        type: 'number',
        title: 'Discount Value',
        description: 'Percentage amount (e.g., 20 for 20%) or fixed amount discount.',
        hidden: ({ parent }:any) => parent?.discountType === 'freeShipping',
        validation: (Rule: { custom: (arg0: (value: any, context: any) => true | "Discount value must be greater than 0" | "Percentage discount cannot exceed 100%") => any; }) => 
          Rule.custom((value: number , context: { parent: any; }) => {
            const { parent } = context;
            if (parent?.discountType !== 'freeShipping' && (value === undefined || value <= 0)) {
              return 'Discount value must be greater than 0';
            }
            if (parent?.discountType === 'percentage' && value > 100) {
              return 'Percentage discount cannot exceed 100%';
            }
            return true;
          }),
      },
      {
        name: 'minimumPurchase',
        type: 'number',
        title: 'Minimum Purchase Amount',
        description: 'Minimum order amount required to use this promo code (optional).',
        initialValue: 0,
      },
      {
        name: 'maxDiscount',
        type: 'number',
        title: 'Maximum Discount Amount',
        description: 'Maximum discount that can be applied (optional, for percentage discounts).',
        hidden: ({ parent }:any) => parent?.discountType !== 'percentage',
      },
      {
        name: 'validFrom',
        type: 'datetime',
        title: 'Valid From',
        description: 'Date and time when the promo code becomes active.',
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: 'validUntil',
        type: 'datetime',
        title: 'Valid Until',
        description: 'Date and time when the promo code expires.',
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: 'usageLimit',
        type: 'number',
        title: 'Usage Limit',
        description: 'Maximum number of times this promo code can be used (leave empty for unlimited).',
      },
      {
        name: 'usedCount',
        type: 'number',
        title: 'Times Used',
        description: 'Automatically tracks how many times this promo code has been used.',
        readOnly: true,
        initialValue: 0,
      },
      {
        name: 'userLimit',
        type: 'number',
        title: 'Usage Per User',
        description: 'Maximum times a single user can use this code (leave empty for unlimited).',
      },
      {
        name: 'applicableCategories',
        type: 'array',
        title: 'Applicable Categories',
        description: 'Only apply to products in these categories (leave empty for all categories).',
        of: [
          {
            type: 'reference',
            to: [{ type: 'category' }],
          },
        ],
      },
      {
        name: 'excludedCategories',
        type: 'array',
        title: 'Excluded Categories',
        description: 'Do not apply to products in these categories.',
        of: [
          {
            type: 'reference',
            to: [{ type: 'category' }],
          },
        ],
      },
      {
        name: 'applicableProducts',
        type: 'array',
        title: 'Applicable Products',
        description: 'Only apply to these specific products (leave empty for all products).',
        of: [
          {
            type: 'reference',
            to: [{ type: 'product' }],
          },
        ],
      },
      {
        name: 'excludedProducts',
        type: 'array',
        title: 'Excluded Products',
        description: 'Do not apply to these specific products.',
        of: [
          {
            type: 'reference',
            to: [{ type: 'product' }],
          },
        ],
      },
      {
        name: 'isActive',
        type: 'boolean',
        title: 'Active',
        description: 'Toggle to enable/disable the promo code.',
        initialValue: true,
      },
      {
        name: 'oneTimeUse',
        type: 'boolean',
        title: 'One-Time Use Per Customer',
        description: 'If enabled, each customer can only use this code once.',
        initialValue: false,
      },
      {
        name: 'newCustomersOnly',
        type: 'boolean',
        title: 'New Customers Only',
        description: 'Restrict to first-time customers only.',
        initialValue: false,
      },
      {
        name: 'applyOnSaleItems',
        type: 'boolean',
        title: 'Apply on Sale Items',
        description: 'Allow promo code to be applied to items already on sale.',
        initialValue: true,
      },
    ],
    preview: {
      select: {
        title: 'code',
        subtitle: 'description',
        discountType: 'discountType',
        discountValue: 'discountValue',
        isActive: 'isActive',
      },
      prepare({ title, subtitle, discountType, discountValue, isActive }:any) {
        let discountText = '';
        if (discountType === 'percentage') {
          discountText = `${discountValue}% OFF`;
        } else if (discountType === 'fixed') {
          discountText = `₹${discountValue} OFF`;
        } else {
          discountText = 'FREE SHIPPING';
        }
        
        return {
          title: `${title} ${isActive ? '✅' : '❌'}`,
          subtitle: `${discountText} - ${subtitle || 'No description'}`,
        };
      },
    },
  };
  
  // Also, you'll need to update your orderSchema to include promo code information:
  // Add these fields to your existing orderSchema:
  
  
  // Update your schemaTypes array to include the new schema
  export const schemaTypes = [categorySchema, productSchema, promoCodeSchema, orderSchema];