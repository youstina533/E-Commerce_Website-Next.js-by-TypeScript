"use client"

import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { Address } from "@/types/productType";
import EmptyAddresses from "../../_components/EmptyAddress/EmptyAddress";
import AddressCard from "../../_components/AddressCard/AddressCard";
import AddAddressModal from "../../_components/AddAddressModal/AddAddressModal";
import getUserAddress from "@/actions/getuseraddress.action";
import removeuseraddress from "../../../actions/removeuseraddress.action"
import { toast } from "@/components/ui/toast"

export default function AddressesPage() {

  const [addresses, setAddresses] = useState<Address[]>([]);    
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);            

  type ApiAddress = { _id: string; name: string; details: string; phone: string; city: string };

  useEffect(() => {
  async function getUserAddressData() {
    const data = await getUserAddress();
    setAddresses(
      (data.data ?? []).map((a: ApiAddress): Address => ({
        _id: a._id,
        name: a.name,
        address: a.details,       
        phone: a.phone,
        city: a.city,
      }))
    );
    }
    getUserAddressData();
  }, [refreshKey]);


  async function removeAddress(id: string){
    const res =  await removeuseraddress(id);
    console.log(res);
    
    if (res.status === "success"){
      toast.add({
          type: "success",
          description: res.message,
          timeout: 2000,
          data: {
            className: "bg-emerald-700 text-white border-emerald-800 font-bold",
            descriptionClassName: "text-white",
          },
        });
      setAddresses((prev) => prev?.filter((p) => p._id !== id) ?? null);
      setRefreshKey((k) => k + 1)
    }
    else{
      toast.add({
        type: "error",
        description: res.message,
        timeout: 2000,
        data: {
          className: "bg-red-700 text-white border-red-800 font-bold",
          descriptionClassName: "text-white",
        },
      });
    }
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            My Addresses
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your saved delivery addresses
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-3 rounded-xl bg-green-600 px-7 py-4 font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
        >
          <FiPlus size={22} />
          Add Address
        </button>

      </div>

      {addresses.length > 0 ? (
        <div className="space-y-5">
          {addresses.map((address) => (
            <AddressCard key={address._id} address={address} removeaddress={removeAddress}/>
          ))}
        </div>
        ) : (
        <EmptyAddresses onAddAddress={() => setIsModalOpen(true)} />
      )}

      <AddAddressModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setRefreshKey((k) => k + 1);   
        }}
      />
    </>
  );
}