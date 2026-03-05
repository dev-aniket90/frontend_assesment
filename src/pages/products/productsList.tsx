import { Button, Checkbox, Empty, Input, Select, Table, Tag, Dropdown, type MenuProps } from "antd";
import ButtonGroup from "antd/es/button/ButtonGroup";
import type { ColumnsType } from "antd/es/table";
import { Check, ChevronDown, FilterIcon, MoreHorizontal, Plus, Search, User2 } from "lucide-react";
import { useState, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import SwapOutlinedIcon from "../../assets/icons/SwapOutlined.svg?react";
import { ProductStatusEnum, ProductsFilterEnum } from "../../enum/products-enum";
import AddProductModal from "./AddProductModal";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { setSearchQuery, setSortOption } from "../../store/slice/productSlice";
import { SortOption } from "../../store/types";

export interface ProductData {
  key: string;
  name: string;
  price: string;
  id: string;
  status: string;
  image: string;
}

const ProductsList = () => {
  const dispatch = useAppDispatch();
  const { products, searchQuery, sortOption } = useAppSelector((state) => state.product);

  const filters = useMemo(() => [
    {
      label: "All",
      value: ProductsFilterEnum.ALL,
      count: products.length,
    },
    {
      label: "Active",
      value: ProductsFilterEnum.ACTIVE,
      count: products.filter(p => p.status === ProductStatusEnum.ACTIVE).length,
    },
    {
      label: "Inactive",
      value: ProductsFilterEnum.INACTIVE,
      count: products.filter(p => p.status === ProductStatusEnum.INACTIVE).length,
    },
  ], [products]);

  const [activeFilter, setActiveFilter] = useState<ProductsFilterEnum>(ProductsFilterEnum.ALL);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Map Redux products to Table format and apply filters/sort
  const filteredAndSortedData = useMemo(() => {
    let result = [...products];

    // Status Filter
    if (activeFilter !== ProductsFilterEnum.ALL) {
      result = result.filter(p => (p.status as string) === (activeFilter as string));
    }

    // Search Filter (Name or ID)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query)
      );
    }

    // Sort Logic
    if (sortOption) {
      result.sort((a, b) => {
        switch (sortOption) {
          case SortOption.ALPHABETICAL_ASC:
            return a.name.localeCompare(b.name);
          case SortOption.ALPHABETICAL_DESC:
            return b.name.localeCompare(a.name);
          case SortOption.PRICE_LOW_HIGH:
            return a.price - b.price;
          case SortOption.PRICE_HIGH_LOW:
            return b.price - a.price;
          default:
            return 0;
        }
      });
    }

    return result.map(p => ({
      key: p.id,
      name: p.name,
      price: `$ ${p.price}`,
      id: p.id,
      status: p.status,
      image: p.imageUrls[0],
    }));
  }, [products, activeFilter, searchQuery, sortOption]);

  const columns: ColumnsType<ProductData> = [
    {
      title: '',
      key: 'checkbox',
      width: 50,
      render: () => <Checkbox />,
    },
    {
      title: 'Product Info',
      key: 'product',
      render: (_, record) => (
        <div className="flex items-center gap-4 border-r w-full border-[var(--border-color)]">
          <div className="w-16 h-12 rounded-lg overflow-hidden flex items-center justify-center transition-colors" style={{ background: 'var(--input-bg)' }}>
            <img
              src={record.image}
              alt={record.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold transition-colors" style={{ color: 'var(--text-primary)' }}>{record.name}</span>
            <span className="text-[#389E0D] dark:text-[#52C41A] font-medium">{record.price}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Product ID',
      dataIndex: 'id',
      key: 'id',
      render: (id) => (
        <div className="flex flex-col">
          <span className="text-xs text-[var(--text-muted)] font-medium">Product ID</span>
          <span className="font-bold transition-colors" style={{ color: 'var(--text-primary)' }}>{id}</span>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag
          className={twMerge("border border-red-500! rounded-2xl! px-4 py-1 text-xs font-medium transition-colors bg-red-50! text-red-500! capitalize w-full text-center! max-w-30 leading-6!", status === ProductStatusEnum.ACTIVE && "bg-green-50! border-green-500! rounded-2xl! text-green-600!")}
        >
          {status}
        </Tag>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: () => (
        <div className="flex justify-end p-2 border rounded-lg transition-colors cursor-pointer hover:bg-[var(--sidebar-bg)]" style={{ borderColor: 'var(--border-color)' }}>
          <MoreHorizontal size={18} className="text-[var(--text-muted)]" />
        </div>
      ),
    },
  ];

  const sortMenuItems: MenuProps['items'] = [
    { key: SortOption.ALPHABETICAL_ASC, label: 'Alpha (A-Z)' },
    { key: SortOption.ALPHABETICAL_DESC, label: 'Alpha (Z-A)' },
    { key: SortOption.PRICE_LOW_HIGH, label: 'Price (Low to High)' },
    { key: SortOption.PRICE_HIGH_LOW, label: 'Price (High to Low)' },
    { type: 'divider' },
    { key: 'clear', label: 'Clear Sort', danger: true },
  ];

  const handleSortClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'clear') {
      dispatch(setSortOption(null));
    } else {
      dispatch(setSortOption(key as SortOption));
    }
  };

  return (
    <div className="px-4">
      <div className="space-y-5">
        <div className="flex gap-2 h-14 items-end justify-between">
          <h1>Products List</h1>
          <Select
            options={[
              { value: "All Categories", label: "All Categories" },
              { value: "Category 1", label: "Category 1" },
            ]}
            suffixIcon={<ChevronDown size={16} />}
            defaultValue={"All Categories"}
          />
        </div>
        <ButtonGroup>
          {filters?.map((filter) => (
            <Button
              className={twMerge(
                "bg-[var(--card-bg)]! h-10! text-[var(--text-primary)]! border-[var(--border-color)]!",
                activeFilter === filter.value && "bg-[var(--primary-color)]! text-white!"
              )}
              onClick={() => setActiveFilter(filter.value as ProductsFilterEnum)}
            >
              {filter.label} {filter?.count && <span className={twMerge("text-xs font-bold px-2 py-1 bg-[var(--main-bg)]! transition-colors duration-300 rounded-md", activeFilter === filter.value && "!bg-[var(--primary-hover)]")}>{filter.count}</span>}
            </Button>
          ))}
        </ButtonGroup>
      </div>
      <div className="border mt-4 border-gray-200 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 p-5 transition-colors shadow-sm">
          <div className="flex items-center flex-1 gap-2">
            <Input
              placeholder="Search Product"
              prefix={<Search size={18} className="text-[var(--text-muted)]" />}
              className="rounded-xl border-[var(--border-color)] max-w-sm h-10! transition-colors bg-[var(--card-bg)] text-[var(--text-primary)]"
              allowClear
              value={searchQuery}
              onChange={(e) => {
                dispatch(setSearchQuery(e.target.value));
                setCurrentPage(1);
              }}
            />
            <Button className="w-10 p-0! flex items-center h-10! justify-center rounded-xl border-none transition-colors bg-[var(--card-bg)] text-[var(--text-primary)]">
              <FilterIcon size={16} />
            </Button>
            <Button className="px-4 flex items-center gap-2 h-10! rounded-xl border-none font-medium transition-colors bg-[var(--card-bg)] text-[var(--text-primary)]">
              <Check className="scale-75" />
              Bulk Action
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Dropdown menu={{ items: sortMenuItems, onClick: handleSortClick }} trigger={['click']}>
              <Button className="px-4 flex items-center gap-2 h-10! rounded-xl font-medium transition-colors border shadow-sm" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)', background: 'var(--card-bg)' }}>
                {sortOption || 'Sort'}
                <SwapOutlinedIcon />
              </Button>
            </Dropdown>
            <Button className="px-4 flex items-center gap-2 h-10! rounded-xl font-medium transition-colors border shadow-sm" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)', background: 'var(--card-bg)' }}>
              <User2 size={16} />
              Support
            </Button>
            <Button
              type="primary"
              className="px-6 flex items-center gap-2 h-10! rounded-xl bg-[var(--primary-color)] font-medium shadow-md hover:bg-[var(--primary-hover)] border-none"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus size={18} />
              Add Product
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[var(--main-bg)] px-6! scrollbar-hide max-h-[calc(100vh-270px)]">
          <Table
            columns={columns}
            dataSource={filteredAndSortedData}
            className="product-table [&_.ant-table-thead]:hidden w-full border border-[var(--border-color)] [&_.ant-table-tbody]:p-6! rounded-xl mb-4 [&_.ant-table-placeholder_.ant-table-cell]:w-full!"
            rowClassName="transition-colors"
            style={{ background: 'var(--main-bg)', borderRadius: "16px", paddingBottom: "0px" }}
            locale={{
              emptyText: (
                <div className="py-16 w-full flex flex-col mx-auto items-center justify-center">
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={
                      <span className="text-gray-400 font-medium text-base">
                        No products found
                      </span>
                    }
                  />
                  {(searchQuery || activeFilter !== ProductsFilterEnum.ALL) && (
                    <Button
                      type="primary"
                      className="mt-4 bg-[#A566FF] hover:bg-[#9747FF] shadow-sm rounded-lg px-6"
                      onClick={() => {
                        dispatch(setSearchQuery(""));
                        setActiveFilter(ProductsFilterEnum.ALL);
                      }}
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>
              )
            }}
            pagination={{
              total: filteredAndSortedData.length,
              pageSize: pageSize,
              current: currentPage,
              onChange: (page, size) => {
                setCurrentPage(page);
                setPageSize(size);
              },
              pageSizeOptions: [10, 20, 30, 40, 50],
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} Products`,
              className: "sticky bottom-0 bg-[var(--card-bg)]! border border-[var(--border-color)] !py-4 !px-4 rounded-bl-xl rounded-br-xl mb-0!",
              style: { background: 'var(--card-bg)' },
            }}
          />
        </div>
      </div>
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default ProductsList;
