import Card from "../../ui/Card";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import { UseFormRegister } from "react-hook-form";
import { FormData } from "./FormularioEmision";

interface Props {
  register: any;
  mayusculas: any;
  watch: any; // <- Asegúrate de que esta línea esté guardada aquí
}

export default function Contratante({ register, mayusculas }: Props) {
  return (
    <Card title="Datos del contratante" subtitle="Información de la persona física o moral contratante.">
      <Select label="Tipo de persona" name="tipoPersona" options={["Física", "Moral"]} registration={register("tipoPersona")} required/>
      <Input label="RFC" name="rfc" registration={mayusculas("rfc")} required/>
      <Input label="Apellidos" name="apellidos" registration={mayusculas("apellidos")} required/>
      <Input label="Nombre(s)" name="nombre" registration={mayusculas("nombre")} required/>
      <Input label="Fecha de nacimiento" name="fechaNacimiento" type="date" registration={register("fechaNacimiento")} required/>
      <Select label="Ocupación" name="ocupacion" options={["Profesionista", "Empleado", "Comerciante", "Empresario", "Estudiante", "Otro"]} registration={register("ocupacion")} required/>
      <Select label="Sexo" name="sexo" options={["Hombre", "Mujer"]} registration={register("sexo")} required/>
      <Select label="Estado civil" name="estadoCivil" options={["Soltero/a", "Casado/a", "Divorciado/a", "Viudo/a", "Unión libre"]} registration={register("estadoCivil")} />
      <Input label="CURP" name="curp" className="md:col-span-2" required registration={mayusculas("curp")} // Mantiene la conversión automática a mayúsculas
/>
      <Select label="Actividad política" name="actividadPolitica" options={["No", "Sí"]} registration={register("actividadPolitica")} required/>
    </Card>
  );
}