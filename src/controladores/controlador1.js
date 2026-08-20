import respJSON from "../configuraciones/respuesta.js";
import { HTTP_CODIGOS } from "../configuraciones/codigos_http.js";
import { logger } from "../../src/funciones/utilerias/logger.js";
// import * as servicios from '../servicios/microservicios.js';
import esquema from "../funciones/validaciones/esquema.js";
import bodys from "../configuraciones/esquemas/generales.js";
import dao from "../dao/descuentos/index.js";
import moment from 'moment-timezone';



//consultar descuento por fecha
export const consultarDesByDate = async (req, res) => {
    let respuesta = {
      ...respJSON,
      codigo: HTTP_CODIGOS._200.contexto._000.codigo,
      mensaje: HTTP_CODIGOS._200.contexto._000.mensaje
    };
    try {
      let params = {
        query: req.query,
        path: req.params,
        body: req.body,
        header: req.headers
      };
  
      let idbot_control = params.path.idbot_control;//obtenemos  el id_bot
      let resBD = await dao.getDesByDate(idbot_control);//entramos al dao para realizar la consulta de los descuentos por fecha
      if (!resBD || resBD.length === 0 || resBD[0] === false) {//en caso de que el resultado de la consulta no exista, no arroje ningun resultado o sea false
        respuesta = {//se mandara una respuesta de incorrecto, no hay resultados
          ...respJSON,
          codigo: HTTP_CODIGOS._400.contexto._0404.codigo,
          mensaje: HTTP_CODIGOS._400.contexto._0404.mensaje
        };
        res.status(HTTP_CODIGOS._400.estatus).send(respuesta);
        return;
      }
  
      respuesta = {//si la consulta se realizo correctamente mandara los datos dentro de resBD
        ...respJSON,
        codigo: HTTP_CODIGOS._200.contexto._000.codigo,
        mensaje: HTTP_CODIGOS._200.contexto._000.mensaje,
        resultado: resBD
      };
      res.status(HTTP_CODIGOS._200.estatus).send(respuesta);
    } catch (error) {//si hay un error en cualquier lugar entrara en el catch
      let respuestaError = {//mandara codigo y mensaje de error al obtener descuento
        ...respJSON,
        codigo: HTTP_CODIGOS._400.contexto._013.codigo,
        mensaje: error.message
      };
  
      res.status(HTTP_CODIGOS._400.estatus).send(respuestaError);
    }
  };