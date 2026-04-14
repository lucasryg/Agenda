using Agenda.Application.Dto;
using Agenda.Domain.Models;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace Agenda.Presentation.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AgendamentoController : ControllerBase
    {
        private readonly IGenericService<Agendamento> _service;
        private readonly IMapper _mapper;

        public AgendamentoController(IGenericService<Agendamento> service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Authorize(Roles = "Admin, AdminEmpresa, Profissional")]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var agendamento = await _service.GetAllAsync();
            var map = _mapper.Map<IEnumerable<AgendamentoDto>>(agendamento);

            return Ok(map);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var agendamento = await _service.GetByIdAsync(id);

            if (agendamento == null) return NotFound();

            var map = _mapper.Map<AgendamentoDto>(agendamento);

            return Ok(map);
        }

        [HttpPost]
        public async Task<IActionResult> Create(AgendamentoCreateDto agendamento)
        {
            var map = _mapper.Map<Agendamento>(agendamento);

            var created = await _service.AddAsync(map);

            if (created == null)
                return BadRequest("Não foi possivel criar o agendamento");

            var response = _mapper.Map<AgendamentoDto>(created);

            return CreatedAtAction(nameof(GetById), new { id = created.AgendamentoId }, response);
        }

        [HttpPut]
        public async Task<IActionResult> Update(int id, AgendamentoUpdateDto agendamento)
        {
            if (id != agendamento.AgendamentoId) return BadRequest();

            var map = _mapper.Map<Agendamento>(agendamento);

            var updated = await _service.UpdateAsync(map);

            var response = _mapper.Map<AgendamentoDto>(updated);

            return Ok(response);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _service.DeleteAsync(id);
            if (!deleted) return NotFound();

            return NoContent();
        }
    }
}