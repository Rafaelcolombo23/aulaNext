"use client";
import { use, useEffect } from "react";

interface IParams {
    params: Promise<{
        id: string
    }>
}

export default function GerenciarClientes({params}: IParams) {

    const {id} = use(params);
    console.log("ID",id)
    useEffect(() => {
        console.log("Use Effect")
    }, [])

    return (
    <>
        <h1>Gerenciar arquivos - {id}</h1>
    </>
    )
}