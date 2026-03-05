import { Carousel } from 'antd';
import { SendHorizonal } from 'lucide-react';
import React from 'react';
interface ProductCardProps {
    name: string;
    price: number;
    vendor: string;
    imageUrls: string[];
    onSend?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, vendor, imageUrls, onSend }) => {
    return (
        <div
            className="group relative border rounded-[20px] p-4 transition-all duration-300 cursor-pointer overflow-hidden shadow-sm hover:shadow-md"
            style={{
                background: 'var(--card-bg)',
                borderColor: 'var(--border-color)',
            }}
        >
            {/* Image Container with Carousel */}
            <div className="rounded-2xl overflow-hidden mb-4 relative h-[240px] w-full bg-[#CDE2CB] dark:bg-[#1D2939]">
                <Carousel
                    dots={{ className: 'custom-carousel-dots' }}
                    className="h-full w-full"
                >
                    {imageUrls.map((url, index) => (
                        <div key={index} className="h-[240px] w-full flex items-center justify-center !flex">
                            <img
                                src={url}
                                alt={`${name} - ${index + 1}`}
                                className="object-contain w-[80%] h-[80%] mx-auto mt-6 transform group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-500"
                            />
                        </div>
                    ))}
                </Carousel>
            </div>

            {/* Details */}
            <div className="px-1">
                <h3 className="font-bold text-[17px] mb-1 leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>{name}</h3>
                <div className="font-bold text-[15px] mb-3 text-[#34C759] dark:text-[#52C41A]">${price}</div>

                {/* Bottom Section Container */}
                <div className="relative h-[44px] overflow-hidden">

                    {/* Vendor Info (Default State) */}
                    <div className="absolute inset-0 flex flex-col justify-center transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-y-full opacity-100 group-hover:opacity-0">
                        <span className="text-[13px] leading-tight text-[var(--text-muted)] font-medium">Vendor</span>
                        <span className="font-bold text-[15px] leading-tight mt-0.5" style={{ color: 'var(--text-primary)' }}>{vendor}</span>
                    </div>

                    {/* Send Button (Hover State) */}
                    <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                        <button
                            onClick={onSend}
                            className="w-full h-full cursor-pointer flex items-center justify-center gap-2 border rounded-[8px] hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 transition-all"
                            style={{
                                background: 'var(--card-bg)',
                                borderColor: 'var(--border-color)',
                                color: 'var(--text-primary)',
                            }}
                        >
                            <SendHorizonal size={15} strokeWidth={2} className="opacity-70" />
                            <span className="font-medium text-[14px]">Send Item</span>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductCard;
