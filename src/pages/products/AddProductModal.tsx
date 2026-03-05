import {
  Button,
  Col,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Upload,
} from 'antd';
import {
  CheckIcon,
  ChevronDown,
  Inbox,
  X
} from 'lucide-react';
import React from 'react';
import { useAppDispatch } from '../../store/store';
import { addProduct } from '../../store/slice/productSlice';
import { ProductStatusEnum } from '../../enum/products-enum';
import { type Product } from '../../store/types';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const [form] = Form.useForm();
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const newProduct: Product = {
        id: Math.floor(1000000 + Math.random() * 9000000).toString(),
        name: values.name,
        price: Number(values.price) || 0,
        vendor: "Own Store", // Default vendor for new products
        status: ProductStatusEnum.ACTIVE,
        imageUrls: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'],
      };

      dispatch(addProduct(newProduct));
      setIsSuccess(true);
    } catch (error) {
      console.log('Validation failed:', error);
    }
  };

  const handleClose = () => {
    onClose();
    form.resetFields();
    setIsSuccess(false);
  };

  return (
    <Modal
      open={isOpen}
      onCancel={handleClose}
      footer={null}
      width={isSuccess ? 800 : 1200}
      closeIcon={<X size={20} className="text-[var(--text-muted)] mt-1" />}
      className="add-product-modal [&_.ant-form-item-vertical]:mb-0! [&_.ant-modal-content]:p-0! [&_.ant-modal-content]:bg-[var(--main-bg)]! [&_.ant-modal-content]:overflow-hidden [&_.ant-modal-content]:rounded-2xl"
      centered
      styles={{
        mask: {
          backdropFilter: 'blur(4px)',
        },
      }}
    >
      <div
        className="transition-all duration-300 p-8"
        style={{
          background: 'var(--main-bg)',
          color: 'var(--text-primary)',
          overflow: 'hidden',
          minHeight: isSuccess ? '174px' : 'auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: isSuccess ? 'center' : 'flex-start'
        }}
      >
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
              <CheckIcon size={40} strokeWidth={3} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2 uppercase" style={{ color: 'var(--text-primary)' }}>Product added Successfully</h2>
            <p className="text-[var(--text-muted)] text-base">Your request has been completed</p>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Add Product</h2>
            <p className="text-[var(--text-muted)] text-sm mb-8">Provide product details, images, and pricing to make your Product available on the platform</p>

            <Form
              form={form}
              layout="vertical"
              requiredMark={(label, { required }) => (
                <span>
                  {label} {required && <span className="text-red-500">*</span>}
                </span>
              )}
            >
              <Row gutter={16}>
                {/* Left Column: General Information */}
                <Col span={12}>
                  <div className="border rounded-2xl p-6 flex flex-col gap-4 transition-colors h-full bg-[var(--card-bg)]" style={{ borderColor: 'var(--border-color)' }}>
                    <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>General Information</h3>

                    <Form.Item
                      label={<span className="font-semibold text-sm">Name</span>}
                      name="name"
                      rules={[{ required: true, message: 'Please enter product name' }]}
                    >
                      <Input
                        placeholder="Product Name"
                        className="h-11 rounded-xl transition-colors"
                        style={{ background: 'var(--input-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </Form.Item>

                    <Form.Item
                      label={<span className="font-semibold text-sm">Description</span>}
                      name="description"
                      rules={[{ required: true, message: 'Please enter description' }]}
                    >
                      <Input.TextArea
                        placeholder="Add Description........."
                        rows={4}
                        className="rounded-xl transition-colors py-3"
                        style={{ background: 'var(--input-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </Form.Item>

                    <Form.Item
                      label={<span className="font-semibold text-sm">Category</span>}
                      name="category"
                      rules={[{ required: true, message: 'Please select category' }]}
                    >
                      <Select
                        placeholder="Select"
                        className="h-11 rounded-xl transition-colors custom-select-height"
                        suffixIcon={<ChevronDown size={16} className="text-[var(--text-muted)]" />}
                        style={{ height: '44px' }}
                        dropdownStyle={{ background: 'var(--card-bg)' }}
                        options={[
                          { value: 'electronics', label: 'Electronics' },
                          { value: 'fashion', label: 'Fashion' },
                        ]}
                      />
                    </Form.Item>

                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          label={<span className="font-semibold text-sm">Processing Time</span>}
                          name="processingTime"
                          rules={[{ required: true }]}
                        >
                          <Input
                            placeholder="Enter Time"
                            className="h-11 rounded-xl transition-colors"
                            style={{ background: 'var(--input-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          label={<span className="font-semibold text-sm">Price</span>}
                          name="price"
                          rules={[{ required: true }]}
                        >
                          <Input
                            placeholder="$ Enter Price"
                            className="h-11 rounded-xl transition-colors"
                            style={{ background: 'var(--input-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </div>
                </Col>

                {/* Right Column: Product Media */}
                <Col span={12}>
                  <div className="border rounded-2xl p-4 transition-colors h-fit bg-[var(--card-bg)]" style={{ borderColor: 'var(--border-color)' }}>
                    <h3 className="text-lg font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Product Media</h3>

                    <Form.Item
                      label={<span className="font-semibold text-sm">Product Photos</span>}
                      name="photos"
                      rules={[{ required: true, message: 'Please upload at least one image' }]}
                    >
                      <Upload.Dragger
                        className="rounded-2xl custom-dragger border-dashed"
                        style={{
                          background: 'var(--main-bg)',
                          borderColor: 'var(--border-color)',
                          padding: '0px 0'
                        }}

                      >
                        <div className="flex flex-col items-center justify-center">
                          {/* <div className="w-12 h-12 bg-[#9747FF20] rounded-xl flex items-center justify-center mb-4 transition-transform hover:scale-110"> */}
                          <Inbox width={48} height={48} className="text-[#9747FF]" />

                          {/* </div> */}
                          <p className="text-sm transition-colors" style={{ color: 'var(--text-primary)' }}>
                            Drop your Images, or <span className="text-[var(--primary-color)] font-normal cursor-pointer">Click to Browse</span>
                          </p>
                          <p className="text-xs text-[var(--text-muted)] mt-2">1600 × 1200 (4:3) recommended, up to 10MB</p>
                        </div>
                      </Upload.Dragger>
                    </Form.Item>
                  </div>
                </Col>
              </Row>
            </Form>

            {/* Footer Buttons */}
            <div className="mt-8 pt-6 border-t flex justify-end gap-4 transition-colors" style={{ borderColor: 'var(--border-color)' }}>
              <Button
                onClick={handleClose}
                className="h-12 px-10 rounded-xl font-semibold transition-colors border shadow-sm max-w-70 w-full h-10!"
              >
                Cancel
              </Button>
              <Button
                type="primary"
                className="h-12 px-10 font-semibold bg-[var(--primary-color)] hover:bg-[var(--primary-hover)] transition-all max-w-70 w-full rounded-md! h-10! border-none"
                onClick={handleSubmit}
              >
                Add Product
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default AddProductModal;
