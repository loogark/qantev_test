import { useNavigate, useParams } from "react-router-dom";
import { Button, Flex, Form } from "antd";
import { Product } from "../type";

export const ProductForm = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id;
  const LocalProducts = localStorage.getItem("productsData");
  const navigate = useNavigate();

  const selectedProduct = LocalProducts
    ? JSON.parse(LocalProducts).find(
        (product: Product) => product.id === productId
      )
    : null;

  const onFinish = (values: any) => {
    let products = LocalProducts ? JSON.parse(LocalProducts) : [];

    products = products.map((p: Product) =>
      p.id === id ? { ...p, ...values } : p
    );
    localStorage.setItem("productsData", JSON.stringify(products));
    navigate("/products");
  };
  return (
    <Form layout="vertical" onFinish={onFinish} initialValues={selectedProduct}>
      <Form.Item
        label="Name"
        name="name"
        rules={[
          {
            required: true,
            min: 3,
            message: "Should be at least 3 characters",
          },
        ]}
      >
        <input name="name" type="text" />
      </Form.Item>
      <Form.Item
        label="Category"
        name="category"
        rules={[
          {
            required: true,
            min: 3,
            message: "Should be at least 3 characters",
          },
        ]}
      >
        <input name="category" type="text" />
      </Form.Item>
      <Flex justify="end" gap="md" vertical={false}>
        <Form.Item label=" ">
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
          <Button
            type="dashed"
            htmlType="button"
            onClick={() => navigate("/products")}
          >
            Cancel
          </Button>
        </Form.Item>
      </Flex>
    </Form>
  );
};
