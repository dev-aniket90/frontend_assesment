import React, { useState } from 'react';
import { Modal, Button, Form, Input, Select, message } from 'antd';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, X } from 'lucide-react';

import { type Product } from '../../store/types';

interface SendGiftModalProps {
    isOpen: boolean;
    onClose: () => void;
    onBack: () => void;
    product: Product | null;
}

// Zod schema for Send Gift form
const sendGiftSchema = z.object({
    recipientEmail: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    recipientName: z.string().min(2, "Name must be at least 2 characters"),
    recipientCompany: z.string().min(2, "Company name must be at least 2 characters"),
    addressLine1: z.string().min(5, "Address must be at least 5 characters"),
    addressLine2: z.string().optional(),
    country: z.string().min(1, "Please select a country"),
    zipCode: z.string().min(4, "Please enter a valid zip code"),
    city: z.string().min(2, "Please enter a city"),
    state: z.string().min(2, "Please enter a state"),
});

type SendGiftFormValues = z.infer<typeof sendGiftSchema>;

const SendGiftModal: React.FC<SendGiftModalProps> = ({ isOpen, onClose, onBack, product }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<SendGiftFormValues>({
        resolver: zodResolver(sendGiftSchema),
        defaultValues: {
            recipientEmail: '',
            recipientName: '',
            recipientCompany: '',
            addressLine1: '',
            addressLine2: '',
            country: '',
            zipCode: '',
            city: '',
            state: '',
        }
    });

    if (!product) return null;

    const onFormSubmit = async (values: SendGiftFormValues) => {
        try {
            setIsSubmitting(true);
            console.log("Form values:", values);

            // Simulate API logic
            await new Promise(resolve => setTimeout(resolve, 800));

            setShowSuccess(true);
        } catch (error) {
            console.error("Submission failed:", error);
            message.error("Failed to send gift. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        reset();
        setShowSuccess(false);
        onClose();
    };

    return (
        <Modal
            open={isOpen}
            onCancel={handleClose}
            footer={null}
            width={showSuccess ? 588 : 1200}
            centered
            className="item-details-modal [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:overflow-hidden [&_.ant-modal-content]:rounded-2xl"
            classNames={{
                container: "p-0! overflow-hidden!"
            }}
            closeIcon={false}
        >
            <div className="flex flex-col h-full text-[var(--text-primary)] bg-[var(--main-bg)]!">
                {showSuccess ? (
                    <div className="flex flex-col items-center justify-center p-12 py-5 bg-[var(--card-bg)] min-h-[178px] text-center">
                        <div className="w-16 h-16 bg-[#34C759] rounded-full flex items-center justify-center mb-6 shadow-sm">
                            <Check width={32} height={32} color="white" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-2 uppercase">Order Sent Successfully!</h2>
                        <p className="text-[var(--text-muted)] font-medium">Your Order has been successfully created.</p>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 bg-[var(--main-bg)]!">
                            <div>
                                <h2 className="text-xl font-bold mb-1 text-[var(--text-primary)]">Send Gift</h2>
                                <p className="text-sm text-[var(--text-muted)]">Send a gift instantly to your recipient through filling out the details in the connect</p>
                            </div>
                            <button
                                onClick={handleClose}
                                className="w-8 h-8 flex cursor-pointer items-center justify-center border border-[var(--border-color)] rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-[var(--card-bg)]"
                            >
                                <X width={16} className="text-[var(--text-primary)]" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex flex-col md:flex-row p-6 gap-4">

                            {/* Left Column: Selected Item */}
                            <div className="w-full md:w-[320px] shrink-0">
                                <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5 h-fit">
                                    <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Selected Item</h3>

                                    {/* Product Preview Card */}
                                    <div className="rounded-xl overflow-hidden mb-4 aspect-square relative bg-[#CDE2CB] dark:bg-[#1D2939]">
                                        <img
                                            src={product.imageUrls[0]}
                                            alt={product.name}
                                            className="w-full h-full object-contain p-6 mix-blend-multiply dark:mix-blend-normal drop-shadow-xl transform -rotate-12"
                                        />
                                    </div>

                                    <div className="px-1">
                                        <h4 className="font-bold text-[15px] text-[var(--text-primary)] mb-1 leading-tight">{product.name}</h4>
                                        <div className="font-bold text-[15px] text-[#34C759] dark:text-[#52C41A]">${product.price}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Forms */}
                            <div className="flex-1 flex flex-col gap-6">
                                <Form
                                    layout="vertical"
                                    onFinish={handleSubmit(onFormSubmit)}
                                    className="flex flex-col gap-6 [&_.ant-form-item-label_label]:font-medium [&_.ant-form-item-label_label]:text-[13px] [&_.ant-form-item-label_label]:text-[var(--text-secondary)]! [&_.ant-input]:h-10 [&_.ant-input]:rounded-md [&_.ant-input]:bg-[var(--main-bg)]! [&_.ant-input]:border-[var(--border-color)]! [&_.ant-input]:text-[var(--text-primary)]! [&_.ant-select-selector]:h-10! [&_.ant-select-selector]:rounded-md [&_.ant-select-selector]:bg-[var(--main-bg)]! [&_.ant-select-selector]:border-[var(--border-color)]! [&_.ant-select-selector]:text-[var(--text-primary)]! font-sans"
                                >
                                    {/* Recipient Details */}
                                    <div className="bg-[var(--card-bg)] border text-[var(--text-primary)] border-[var(--border-color)] rounded-xl p-6">
                                        <h3 className="text-[17px] font-bold text-[var(--text-primary)] mb-5">Recipient Details</h3>

                                        <div className="space-y-4">
                                            <Controller
                                                name="recipientEmail"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>Recipient Email <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.recipientEmail ? 'error' : ''}
                                                        help={errors.recipientEmail?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="Enter Email" />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="recipientName"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>Recipient Name <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.recipientName ? 'error' : ''}
                                                        help={errors.recipientName?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="Enter Name" />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="recipientCompany"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>Recipient Company <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.recipientCompany ? 'error' : ''}
                                                        help={errors.recipientCompany?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="Enter Company Name" />
                                                    </Form.Item>
                                                )}
                                            />
                                        </div>
                                    </div>

                                    {/* Address Details */}
                                    <div className="bg-[var(--card-bg)] border text-[var(--text-primary)] border-[var(--border-color)] rounded-xl p-6">
                                        <h3 className="text-[17px] font-bold text-[var(--text-primary)] mb-5">Address Details</h3>

                                        <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                                            <Controller
                                                name="addressLine1"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>Address Line 1 <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.addressLine1 ? 'error' : ''}
                                                        help={errors.addressLine1?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="Enter Address" />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="addressLine2"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label="Address Line 2"
                                                        validateStatus={errors.addressLine2 ? 'error' : ''}
                                                        help={errors.addressLine2?.message}
                                                    >
                                                        <Input {...field} placeholder="Enter Address" />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="country"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>Country <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.country ? 'error' : ''}
                                                        help={errors.country?.message}
                                                        required
                                                    >
                                                        <Select {...field} className='w-full h-10' placeholder="Country Name" value={undefined} options={[
                                                            { value: 'US', label: 'United States' },
                                                            { value: 'UK', label: 'United Kingdom' },
                                                            { value: 'CA', label: 'Canada' },
                                                            { value: 'AU', label: 'Australia' },
                                                        ]} />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="zipCode"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>Zip Code <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.zipCode ? 'error' : ''}
                                                        help={errors.zipCode?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="Enter Code" />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="city"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>City <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.city ? 'error' : ''}
                                                        help={errors.city?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="City Name" />
                                                    </Form.Item>
                                                )}
                                            />

                                            <Controller
                                                name="state"
                                                control={control}
                                                render={({ field }) => (
                                                    <Form.Item
                                                        label={<span>State <span className="text-red-500">*</span></span>}
                                                        validateStatus={errors.state ? 'error' : ''}
                                                        help={errors.state?.message}
                                                        required
                                                    >
                                                        <Input {...field} placeholder="State Name" />
                                                    </Form.Item>
                                                )}
                                            />
                                        </div>
                                    </div>
                                </Form>
                            </div>
                        </div>

                        {/* Footer Buttons */}
                        <div className="p-5 border-t border-[var(--border-color)] flex justify-end gap-3 bg-[var(--main-bg)]! mt-auto">
                            <Button
                                onClick={onBack}
                                className="h-10! px-12 rounded-lg font-medium border-[var(--border-color)] shadow-sm w-70 bg-[var(--card-bg)] text-[var(--text-primary)]"
                            >
                                &larr; Back
                            </Button>
                            <Button
                                type="primary"
                                onClick={handleSubmit(onFormSubmit)}
                                loading={isSubmitting}
                                className="h-10! px-12 rounded-lg font-medium bg-[var(--primary-color)] hover:bg-[var(--primary-hover)] shadow-md border-none w-70"
                            >
                                Confirm Order
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </Modal>
    );
};

export default SendGiftModal;
