import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      lowercase: true,
      enum: {
        values: ['indoor', 'outdoor', 'hanging', 'seed-starter'],
        message: '{VALUE} is not a supported category'
      }
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be a positive number']
    },
    img: {
      type: String,
      required: [true, 'Product image URL is required'],
      trim: true
    },
    emoji: {
      type: String,
      default: '🪴',
      trim: true
    },
    badge: {
      type: String,
      default: null,
      trim: true
    },
    desc: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    stock: {
      type: Number,
      default: 50,
      min: [0, 'Stock cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;
