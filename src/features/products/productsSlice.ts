import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { Product, RequestStatus } from '../../types';

interface ProductsState {
  items: Product[];
  status: RequestStatus;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

const PRODUCTS_API_URL = 'https://fakestoreapi.com/products';

function isProductArray(data: unknown): data is Product[] {
  return (
    Array.isArray(data) &&
    data.every(
      (item): item is Product =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Record<string, unknown>).id === 'number' &&
        typeof (item as Record<string, unknown>).title === 'string' &&
        typeof (item as Record<string, unknown>).price === 'number' &&
        typeof (item as Record<string, unknown>).description === 'string' &&
        typeof (item as Record<string, unknown>).category === 'string' &&
        typeof (item as Record<string, unknown>).image === 'string'
    )
  );
}

export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>('products/fetchProducts', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(PRODUCTS_API_URL);
    if (!response.ok) {
      return rejectWithValue(`Lỗi tải dữ liệu (HTTP ${response.status})`);
    }
    const data: unknown = await response.json();
    if (!isProductArray(data)) {
      return rejectWithValue('Dữ liệu sản phẩm trả về không hợp lệ');
    }
    return data;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Không thể kết nối tới máy chủ sản phẩm';
    return rejectWithValue(message);
  }
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.payload ?? action.error.message ?? 'Đã xảy ra lỗi khi tải sản phẩm';
      });
  },
});

export const selectAllProducts = (state: RootState): Product[] =>
  state.products.items;

export const selectProductsStatus = (state: RootState): RequestStatus =>
  state.products.status;

export const selectProductsError = (state: RootState): string | null =>
  state.products.error;

export const selectProductById = (
  state: RootState,
  productId: number
): Product | undefined =>
  state.products.items.find((product) => product.id === productId);

export default productsSlice.reducer;
