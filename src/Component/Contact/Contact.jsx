import React, { useState } from 'react';
import {
  Button,
  Cascader,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Mentions,
  Segmented,
  Select,
  TreeSelect,
} from 'antd';
import axios from 'axios';

const { RangePicker } = DatePicker;

const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 6 },
  },
  wrapperCol: {
    xs: { span: 24 },
    sm: { span: 14 },
  },
};

const Contact = () => {


   

   const handel =  async(values)=>{
      await axios.post('https://proxstream.online/public/contact-form',values)
     .then(response => {
      alert(response.data);
     })
    .catch(error =>{
      alert('There was an error!',error);
    }
    );
  }

  const [form] = Form.useForm();
  const variant = Form.useWatch('variant', form);
  return (
    <>
    <h1>contact me</h1>
    <Form
      {...formItemLayout}
      form={form}
      onFinish={handel}
      variant={variant || 'filled'}
      style={{ maxWidth: 600 }}
      initialValues={{ variant: 'filled' }}
    >
      {/* <Form.Item label="Form variant" name="variant">
        <Segmented options={['outlind', 'filled', 'borderless', 'underlined']} />
      </Form.Item> */}

      <Form.Item   name="Full Name" label="Full Name"   rules={[{ required: true, message: 'Please Enter name' }]}>
        <Input />
      </Form.Item>
      <Form.Item    name="Email"  label="Email"      rules={[{ required: true, message: 'Please Enter Email ' }]}>
    
        <Input />
      </Form.Item>

      <Form.Item
        label="mobile Number"
      
      
        name="mobile tNumber"
        rules={[{ required: true, message: 'Please enter Number' }]}
      >
        <InputNumber style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        label="Address"
        
        
        name="Address"
        rules={[{ required: true, message: 'Please Enter Address' }]}
      >
        <Input.TextArea />
      </Form.Item>

      <Form.Item
        label="Mentions"

       
        name="Mentions"
        rules={[{ required: true, message: 'Please Enter maintaions' }]}
      >
        <Mentions />
      </Form.Item>

     
   

   


      <Form.Item
        label="DOB"
        name="DatePicker"
        
      >
        <DatePicker />
      </Form.Item>

     

      <Form.Item label={null}>
        
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
    </>
  );
};

export default Contact