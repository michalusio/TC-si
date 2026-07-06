import { addEnum } from "../typeSetup";
import { boolType } from "./bool";

export const componentType = addEnum(
  "ComponentType",
  "Contains identifiers for all components in the game",
  ['com_on', 'com_off', 'com_and_bit', 'com_and_3_bit', 'com_switch_bit', 'com_switch_word', 'com_add', 'com_constant', 'com_equal', 'com_less_s', 'com_less_u', 'com_mux', 'com_nand_word', 'com_not_word', 'com_lsl', 'com_lsr', 'com_asr', 'com_rol', 'com_ror', 'com_xor_word', 'com_xnor_word', 'com_counter', 'com_decoder_1', 'com_decoder_2', 'com_decoder_3', 'com_div', 'com_mod', 'com_delay_line_bit', 'com_splitter_bit_2', 'com_splitter_bit_4', 'com_splitter_bit_8', 'com_maker_bit_2', 'com_maker_bit_4', 'com_maker_bit_8', 'com_full_adder', 'com_mul', 'com_nand_bit', 'com_nor_bit', 'com_not_bit', 'com_splitter_word_2', 'com_splitter_word_4', 'com_splitter_word_8', 'com_maker_word_2', 'com_maker_word_4', 'com_maker_word_8', 'com_static_indexer', 'com_static_indexer_config', 'com_concatenator_2', 'com_concatenator_4', 'com_concatenator_8', 'com_or_bit', 'com_or_3_bit', 'com_or_word', 'com_and_word', 'com_nor_word', 'com_register_word', 'com_delay_line_word', 'com_register_bit', 'com_inc', 'com_neg', 'com_ram_fast', 'com_load_port', 'com_store_port', 'com_ssd', 'com_time', 'com_console', 'com_keyboard', 'com_xnor_bit', 'com_xor_bit', 'com_cc_input', 'com_cc_output'],
  boolType
);