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

const NavBar = () => {

const [loading, setLoading] = useState(false)


   

   const handel =  async(values)=>{
    setLoading(true);
      await axios.post('https://proxstream.online/public/register',values)
     .then(response => {
      alert('registeation success');
     })
    .catch(error =>{
      alert('There was an error!',error);
    }
    )
    .finally(()=>{
      setLoading(false);
    });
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

      <Form.Item   name="Name" label=" Name"   rules={[{ required: true, message: 'Please Enter name' }]}>
        <Input />
      </Form.Item>
      <Form.Item    name="Email"  label="Email"      rules={[{ required: true, message: 'Please Enter Email ' }]}>
    
        <Input />
      </Form.Item>

      <Form.Item
        label="phone"
      
      
        name="phone"
        rules={[{ required: true, message: 'Please enter Number' }]}
      >
        <InputNumber style={{ width: '100%' }} />
      </Form.Item>


     



      <Form.Item
        label="DOB"
        name="DatePicker"
        
      >
        <DatePicker />
      </Form.Item>


       <Form.Item
        label="Password"
        name="Password"
        rules={[{ required: true, message: 'Please Enter Password' }]}
      >
        <InputNumber style={{ width: '100%' }} /> 
      </Form.Item>

      <Form.Item    name="role"  label="role"      rules={[{ required: true, message: 'Please Enter role ' }]}>
    
        <Input />
      </Form.Item>

     

      <Form.Item label={null}>
        
        <Button type="primary" htmlType="register">
          {loading? 'Registrating....':'Resiter'}
        </Button>
      </Form.Item>
    </Form>
    </>
  );
};

export default NavBar