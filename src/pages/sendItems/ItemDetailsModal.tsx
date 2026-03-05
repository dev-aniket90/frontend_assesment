import { Button, Modal } from 'antd';
import { Store, X } from 'lucide-react';
import React, { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { type Product } from '../../store/types';

interface ItemDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
    onSendItem?: (productId: string) => void;
}

const ItemDetailsModal: React.FC<ItemDetailsModalProps> = ({ isOpen, onClose, product, onSendItem }) => {
    const [selectedImageIdx, setSelectedImageIdx] = useState(0);
    const [selectedColor, setSelectedColor] = useState('red');
    const [selectedSize, setSelectedSize] = useState('us-8');

    if (!product) return null;

    // Expand to 4 images for the thumbnail grid (matching design)
    const galleryImages = [
        product.imageUrls[0] || '',
        product.imageUrls[1] || product.imageUrls[0] || '',
        product.imageUrls[0] || '',
        product.imageUrls[1] || product.imageUrls[0] || ''
    ];

    return (
        <Modal
            open={isOpen}
            onCancel={onClose}
            footer={null}
            width={1200}
            centered
            className="item-details-modal [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:overflow-hidden [&_.ant-modal-content]:rounded-2xl"
            closeIcon={false} // Custom close button used
            classNames={{
                container: "p-0! overflow-hidden!"
            }}
        >
            <div className="flex flex-col h-full bg-[var(--main-bg)] text-[var(--text-primary)]">
                {/* Header */}
                <div className="flex items-center justify-between p-6">
                    <div>
                        <h2 className="text-xl font-bold mb-1 text-[var(--text-primary)]">Item Details</h2>
                        <p className="text-sm text-[var(--text-muted)]">Review product information, pricing, and specifications and other details below.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center border cursor-pointer border-[var(--border-color)] rounded-md hover:bg-[var(--sidebar-bg)] transition-colors bg-[var(--card-bg)]"
                    >
                        <X width={16} className="text-[var(--text-primary)]" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex flex-col md:flex-row p-6 gap-6">

                    {/* Left Column: Image Gallery */}
                    <div className="w-full md:w-[380px] shrink-0 flex flex-col gap-4">
                        {/* Main Image */}
                        <div className="w-full aspect-square rounded-xl overflow-hidden relative bg-[#CDE2CB] dark:bg-[#1D2939]">
                            {/* Carousel Indicators */}
                            <div className="absolute top-4 left-0 w-full flex justify-center gap-1.5 px-4 z-10">
                                {galleryImages.map((_, idx) => (
                                    <div
                                        key={idx}
                                        className={twMerge(
                                            "h-1 rounded-full w-full transition-all duration-300",
                                            selectedImageIdx === idx ? "bg-white" : "bg-white/40"
                                        )}
                                    />
                                ))}
                            </div>

                            <img
                                src={galleryImages[selectedImageIdx]}
                                alt={product.name}
                                className="w-full h-full object-contain p-8 mix-blend-multiply dark:mix-blend-normal drop-shadow-xl transform -rotate-12 hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Thumbnails */}
                        <div className="grid grid-cols-3 gap-3">
                            {galleryImages.slice(1, 4).map((img, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedImageIdx(idx + 1)}
                                    className={twMerge(
                                        "aspect-square rounded-xl overflow-hidden cursor-pointer transition-all",
                                        "bg-[#CDE2CB]/50 dark:bg-[#1D2939]/50 hover:bg-[#CDE2CB] dark:hover:bg-[#1D2939]",
                                        selectedImageIdx === (idx + 1) ? "ring-2 ring-[var(--primary-color)]" : ""
                                    )}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${idx + 1}`}
                                        className="w-full h-full object-contain p-2 mix-blend-multiply dark:mix-blend-normal transform -rotate-12"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Vendor Badge */}
                        <div className="flex items-center gap-3 p-3 border border-[var(--border-color)] rounded-xl mt-2 bg-[var(--card-bg)]">
                            <div className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center bg-[var(--main-bg)]">
                                <Store size={18} className="text-[var(--text-muted)]" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[12px] text-[var(--text-muted)] font-medium">Vendor Name</span>
                                <span className="text-[14px] font-bold text-[var(--text-primary)] leading-tight">{product.vendor}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="flex-1 flex flex-col">
                        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">{product.name}</h1>
                        <div className="text-xl font-bold text-[#34C759] dark:text-[#52C41A] mb-6">${product.price}</div>

                        <div className="mb-5">
                            <h3 className="text-[15px] font-bold text-[var(--text-primary)] mb-2">Description</h3>
                            <p className="text-[13px] text-[var(--text-muted)] leading-relaxed text-justify">
                                Unleash urban energy with every step. These PUMA kicks fuse street-smart style with athletic
                                performance, built for those who don't just walk, but move with purpose. Engineered with
                                responsive cushioning, breathable mesh, and a grippy rubber sole, they're designed to go the
                                distance. Unleash urban energy with every step. These PUMA kicks fuse street-smart style with
                                athletic performance, built for those who don't just walk, but move with purpose.
                            </p>
                        </div>

                        {/* Options */}
                        <div className="border border-[var(--border-color)] rounded-xl px-5 py-4 bg-[var(--card-bg)]">
                            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-6">Product Options Available</h3>

                            {/* Color Selection */}
                            <div className="mb-6">
                                <h4 className="text-[14px] font-bold text-[var(--text-primary)] mb-3">Select Colors</h4>
                                <div className="grid grid-cols-3 gap-3">
                                    {['green', 'yellow', 'red'].map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={twMerge(
                                                "py-2.5 rounded-md cursor-pointer border text-sm font-medium transition-colors capitalize",
                                                selectedColor === color
                                                    ? "border-[var(--primary-color)] text-[var(--primary-color)] bg-[var(--primary-color)]/10"
                                                    : "border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--primary-color)]"
                                            )}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Size Selection */}
                            <div>
                                <h4 className="text-[14px] font-bold text-[var(--text-primary)] mb-3">Select Size</h4>
                                <div className="grid grid-cols-3 gap-3">
                                    {['us-7', 'us-8', 'us-9'].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={twMerge(
                                                "py-2.5 rounded-md border cursor-pointer text-sm font-medium transition-colors uppercase",
                                                selectedSize === size
                                                    ? "border-[var(--primary-color)] text-[var(--primary-color)] bg-[var(--primary-color)]/10"
                                                    : "border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--primary-color)]"
                                            )}
                                        >
                                            {size.replace('-', ' ')}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-6 border-t border-[var(--border-color)] flex justify-end gap-3 bg-[var(--main-bg)]!">
                    <Button
                        onClick={onClose}
                        className="h-10! px-8 rounded-lg w-44.5 flex items-center justify-center font-medium border-[var(--border-color)] shadow-sm bg-[var(--card-bg)] text-[var(--text-primary)]"
                    >
                        &larr;
                        Back
                    </Button>
                    <Button
                        type="primary"
                        onClick={() => {
                            if (onSendItem) onSendItem(product.id);
                        }}
                        className="h-10! px-10 w-44.5 rounded-lg font-medium bg-[var(--primary-color)] hover:bg-[var(--primary-hover)] shadow-md border-none"
                    >
                        Send Item
                    </Button>
                </div>

            </div>
        </Modal>
    );
};

export default ItemDetailsModal;
