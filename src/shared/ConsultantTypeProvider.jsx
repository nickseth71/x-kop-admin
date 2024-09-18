// src/context/ConsultantTypeContext.js

import React, { createContext, useState, useEffect, useContext } from 'react';
import useHttpRequest from './../hooks/useHttpRequest';
import { currencySymbol } from '../constant';

const ConsultantTypeContext = createContext();

export const useConsultantType = () => useContext(ConsultantTypeContext);

export const ConsultantTypeProvider = ({ children }) => {
  const { data, fetchData } = useHttpRequest();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [consultantTypes, setConsultantTypes] = useState([]);

  useEffect(() => {
    fetchData("/api/v1/consultationType/getConsultationType");
  }, []);

  useEffect(() => {
    if (data) {
      setConsultantTypes(data.map((item) => ({ ...item, id: item._id })));
    }
  }, [data]);

  const handleEditClick = (row) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await fetchData(
        `/api/v1/consultationType/deleteConsultationType/${id}`,
        "DELETE",
        null
      );
    }
  };

  const handleSave = async () => {
    if (!selectedRow) return;

    if (selectedRow.id) {
      await fetchData(
        `/api/v1/consultationType/updateConsultationType/${selectedRow.id}`,
        "PUT",
        {
          ConsultationTypeName: selectedRow.ConsultationTypeName,
          FeePerMinute: selectedRow.FeePerMinute,
          IsActive: selectedRow.IsActive,
        }
      );
    } else {
      await fetchData(
        "/api/v1/consultationType/createConsultationType",
        "POST",
        {
          ConsultationTypeName: selectedRow.ConsultationTypeName,
          FeePerMinute: selectedRow.FeePerMinute,
          IsActive: true,
        }
      );
    }

    setIsModalOpen(false);
  };

  return (
    <ConsultantTypeContext.Provider
      value={{
        consultantTypes,
        isModalOpen,
        selectedRow,
        setSelectedRow,
        setIsModalOpen,
        handleEditClick,
        handleDeleteClick,
        handleSave,
      }}
    >
      {children}
    </ConsultantTypeContext.Provider>
  );
};
