using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs;

namespace Application.Interfaces
{
    public interface IDogClient
    {

        //Verifica se existe o Id Do Dog para fazer o relacionamento referencial
        //Relacionar os microsserviços um com outro
        Task<bool> DogExists(Guid DogId);

        Task<DogDto> GetDogById(Guid dogId);

    
    }
}
