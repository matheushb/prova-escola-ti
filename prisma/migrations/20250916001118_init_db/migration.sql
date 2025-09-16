-- CreateTable
CREATE TABLE "public"."Imovel" (
    "id" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "data_compra" TIMESTAMP(3) NOT NULL,
    "endereco" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Imovel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Comodo" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "imovel_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Comodo_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Comodo" ADD CONSTRAINT "Comodo_imovel_id_fkey" FOREIGN KEY ("imovel_id") REFERENCES "public"."Imovel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
