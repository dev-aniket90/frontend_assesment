import { Button, Checkbox, ConfigProvider, Input, Slider, Dropdown, type MenuProps } from 'antd';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import React, { useState, useMemo } from 'react';
import ProductCard from '../../components/ProductCard';
import ItemDetailsModal from './ItemDetailsModal';
import SendGiftModal from './SendGiftModal';
import SwapOutlinedIcon from "../../assets/icons/SwapOutlined.svg?react";
import { useAppDispatch, useAppSelector } from '../../store/store';
import { setSearchQuery, setSortOption } from '../../store/slice/productSlice';
import { SortOption, type Product } from '../../store/types';

const ItemList: React.FC = () => {
    const dispatch = useAppDispatch();
    const { products, searchQuery, sortOption } = useAppSelector((state) => state.product);

    const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isSendGiftOpen, setIsSendGiftOpen] = useState(false);
    const isDarkMode = false;

    const toggleSection = (id: string) => {
        setCollapsedSections(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // Search filter (Name or ID)
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.id.toLowerCase().includes(query)
            );
        }

        // Sort logic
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

        return result;
    }, [products, searchQuery, sortOption]);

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

    const renderFilterCheckboxes = () => (
        <div className="space-y-2.5 mt-4">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="flex items-center">
                    <Checkbox
                        defaultChecked={i === 1}
                        className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-[13px] hover:text-[#9747FF]`}
                    >
                        Name
                    </Checkbox>
                </div>
            ))}
            <div className="pt-1">
                <span className="text-[#9747FF] text-[13px] font-medium cursor-pointer hover:underline">
                    +10 More
                </span>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col h-full w-full bg-transparent">

            {/* Top Header Area */}
            <div className="px-6 py-4 flex items-center justify-between shrink-0 border-b" style={{ borderColor: 'var(--border-color)', background: 'var(--main-bg)' }}>
                <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>Send Item</h1>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search Items..."
                        prefix={<Search size={16} className="text-gray-400 mr-1" />}
                        className="w-[380px] h-10 rounded-xl transition-colors border-gray-200"
                        value={searchQuery}
                        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                        allowClear
                    />
                    <Dropdown menu={{ items: sortMenuItems, onClick: handleSortClick }} trigger={['click']}>
                        <Button className="px-4 flex items-center gap-2 h-10! rounded-xl font-medium transition-colors border shadow-sm" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)', background: 'var(--card-bg)' }}>
                            {sortOption || 'Sort'}
                            <SwapOutlinedIcon />
                        </Button>
                    </Dropdown>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex flex-1 overflow-hidden relative">

                {/* Left Sidebar Filters */}
                <div
                    className="w-[280px] shrink-0 border-r overflow-y-auto p-6 scrollbar-hide pb-24"
                    style={{
                        borderColor: 'var(--border-color)',
                        background: 'var(--main-bg)'
                    }}
                >
                    {/* Filters Header */}
                    <div className="flex items-center justify-between mb-8">
                        <span className="font-bold text-[15px]" style={{ color: 'var(--text-primary)' }}>Filters</span>
                        <button
                            onClick={() => {
                                dispatch(setSearchQuery(''));
                                dispatch(setSortOption(null));
                            }}
                            className="text-[13px] border rounded-lg px-3 py-1 font-medium transition-colors hover:bg-black/5 cursor-pointer"
                            style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                        >
                            Clear All
                        </button>
                    </div>

                    {/* Filter Sections */}
                    <div className="space-y-8">

                        {/* Categories */}
                        <div className="border-b pb-6" style={{ borderColor: 'var(--border-color)' }}>
                            <div
                                className="flex items-center justify-between cursor-pointer group"
                                onClick={() => toggleSection('categories')}
                            >
                                <span className="font-bold text-[14px]" style={{ color: 'var(--text-primary)' }}>Categories</span>
                                {collapsedSections['categories'] ?
                                    <ChevronDown size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" /> :
                                    <ChevronUp size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                                }
                            </div>
                            <div className={`transition-all duration-300 overflow-hidden ${collapsedSections['categories'] ? 'max-h-0 opacity-0' : 'max-h-[500px] opacity-100'}`}>
                                {renderFilterCheckboxes()}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="border-b pb-6 " style={{ borderColor: 'var(--border-color)' }}>
                            <div
                                className="flex items-center justify-between cursor-pointer group mb-4"
                                onClick={() => toggleSection('price')}
                            >
                                <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Price Range</span>
                                {collapsedSections['price'] ?
                                    <ChevronDown size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" /> :
                                    <ChevronUp size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                                }
                            </div>
                            <div className={`transition-all duration-300 px-2 overflow-hidden ${collapsedSections['price'] ? 'max-h-0 opacity-0' : 'max-h-[100px] opacity-100'}`}>
                                <ConfigProvider
                                    theme={{
                                        token: {
                                            colorPrimary: '#9747FF',
                                            colorFillSecondary: isDarkMode ? '#333' : '#E5E7EB',
                                        },
                                    }}
                                >
                                    <Slider
                                        range
                                        defaultValue={[0, 100]}
                                        tooltip={{ formatter: null }}
                                        className="mx-2 mb-6"
                                    />
                                </ConfigProvider>
                                <div className="flex items-center justify-between px-1">
                                    <span className="font-medium text-xs" style={{ color: 'var(--text-primary)' }}>$0</span>
                                    <span className="font-medium text-xs" style={{ color: 'var(--text-primary)' }}>$8,000</span>
                                </div>
                            </div>
                        </div>

                        {/* Vendors */}
                        <div>
                            <div
                                className="flex items-center justify-between cursor-pointer group"
                                onClick={() => toggleSection('vendors')}
                            >
                                <span className="font-bold text-[14px]" style={{ color: 'var(--text-primary)' }}>Vendors</span>
                                {collapsedSections['vendors'] ?
                                    <ChevronDown size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" /> :
                                    <ChevronUp size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                                }
                            </div>
                            <div className={`transition-all duration-300 overflow-hidden ${collapsedSections['vendors'] ? 'max-h-0 opacity-0' : 'max-h-[500px] opacity-100'}`}>
                                {renderFilterCheckboxes()}
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Content Grid */}
                <div className="flex-1 overflow-y-auto w-full p-6 scrollbar-hide pb-24" style={{ background: 'var(--main-bg)' }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
                        {filteredAndSortedProducts.map((product) => (
                            <div key={product.id} onClick={() => setSelectedProduct(product)} className="w-full">
                                <ProductCard
                                    name={product.name}
                                    price={product.price}
                                    vendor={product.vendor}
                                    imageUrls={product.imageUrls}
                                    onSend={() => console.log('Send Item Clicked:', product.id)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <ItemDetailsModal
                isOpen={!!selectedProduct && !isSendGiftOpen}
                onClose={() => setSelectedProduct(null)}
                product={selectedProduct}
                onSendItem={() => {
                    setIsSendGiftOpen(true);
                }}
            />

            <SendGiftModal
                isOpen={isSendGiftOpen}
                onClose={() => {
                    setIsSendGiftOpen(false);
                    setSelectedProduct(null);
                }}
                onBack={() => {
                    setIsSendGiftOpen(false);
                }}
                product={selectedProduct}
            />
        </div>
    );
};

export default ItemList;
