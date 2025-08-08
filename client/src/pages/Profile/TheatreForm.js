import { Modal, Form, Input, message } from 'antd';
import Button from '../../components/Button';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HideLoading, ShowLoading } from '../../redux/loaderSlice';
import { AddTheatre, UpdateTheatre } from '../../apicalls/theatres';

function TheatreForm({
  showTheatreFormModel,
  setShowTheatreFormModel,
  formType,
  setFormType,
  selectedTheatre,
  setSelectedTheatre,
  getData
}) {
  const { user } = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      dispatch(ShowLoading());
      let response = null;

      if (formType === 'add') {
        values.owner = user.id;
        response = await AddTheatre(values);
      } else {
        if (!selectedTheatre?.id) {
          throw new Error("Theatre ID is missing");
        }
        response = await UpdateTheatre({
          ...values,
          theatreId: selectedTheatre.id,
        });
      }

      if (response.success) {
        message.success(response.message);
        getData();
        setShowTheatreFormModel(false);
        setSelectedTheatre(null);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(error.message);
    } finally {
      dispatch(HideLoading());
    }
  };
useEffect(() => {
  if (formType === 'edit' && selectedTheatre) {
    form.setFieldsValue({
      name: selectedTheatre.name,
      address: selectedTheatre.address,
      phone: selectedTheatre.phone,
      email: selectedTheatre.email,
    });
  } else {
    form.resetFields();
  }
}, [formType, selectedTheatre]);

  return (
    <Modal
      title={formType === 'add' ? 'Add Theatre' : 'Edit Theatre'}
      open={showTheatreFormModel}
      onCancel={() => {
        setShowTheatreFormModel(false);
        setTimeout(() => {
          setSelectedTheatre(null); // Delay clearing to prevent breaking `onFinish`
        }, 300);
      }}
      footer={null}
    >
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item
          label="Theatre Name"
          name="name"
          rules={[{ required: true, message: 'Please input theatre name!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Address"
          name="address"
          rules={[{ required: true, message: 'Please input address!' }]}
        >
          <Input.TextArea />
        </Form.Item>
        <Form.Item
          label="Phone Number"
          name="phone"
          rules={[{ required: true, message: 'Please input phone number!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Email Id"
          name="email"
          rules={[{ required: true, message: 'Please input email!' }]}
        >
          <Input />
        </Form.Item>
        <div className="flex justify-end gap-1">
          <Button
            title="Cancel"
            variant="outlined"
            type="button"
            onClick={() => {
              setShowTheatreFormModel(false);
              setTimeout(() => setSelectedTheatre(null), 300);
            }}
          />
          <Button title="Save" type="submit" />
        </div>
      </Form>
    </Modal>
  );
}

export default TheatreForm;
