import { Space, Table } from "antd";
import data from "../data/products.json";
import { useEffect } from "react";
import { Product } from "../type";

interface DataType extends Product {}

export const Products = () => {
  const localProducts = localStorage.getItem("productsData");

  useEffect(() => {
    if (!localProducts) {
      localStorage.setItem("productsData", JSON.stringify(data));
    }
  }, []);

  const columns = [
    {
      title: "Edit",
      key: "edit",
      render: (_: any, record: DataType) => (
        <Space size="middle">
          <a href={`/products/${record.id}`}>Edit Form</a>
        </Space>
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Stock Quantity",
      dataIndex: "stockQuantity",
      key: "stockQuantity",
    },
    {
      title: "Launch Date",
      dataIndex: "launchDate",
      key: "launchDate",
    },
  ];

  return (
    <Table<DataType>
      columns={columns}
      dataSource={localProducts ? JSON.parse(localProducts) : data}
    />
  );
};
